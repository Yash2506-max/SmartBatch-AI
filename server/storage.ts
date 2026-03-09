import { db } from "./db";
import { 
  users, datasets, batches, recommendations, predictions,
  type User, type InsertUser,
  type Dataset, type InsertDataset,
  type Batch, type InsertBatch,
  type Recommendation, type InsertRecommendation,
  type Prediction, type InsertPrediction
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Auth
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Datasets
  createDataset(dataset: InsertDataset): Promise<Dataset>;
  getDatasets(): Promise<Dataset[]>;
  getDataset(id: number): Promise<Dataset | undefined>;

  // Batches
  createBatch(batch: InsertBatch): Promise<Batch>;
  getBatches(): Promise<Batch[]>;
  getAnomalies(): Promise<Batch[]>;
  getGoldenBatch(): Promise<Batch | undefined>;
  getBatchMetrics(): Promise<{
    totalBatches: number;
    averageEnergy: number;
    averageYield: number;
    anomalyCount: number;
  }>;

  // Recommendations
  createRecommendation(rec: InsertRecommendation): Promise<Recommendation>;
  getRecommendations(): Promise<Recommendation[]>;

  // Predictions
  createPrediction(pred: InsertPrediction): Promise<Prediction>;
  getPredictions(): Promise<Prediction[]>;
}

export class DatabaseStorage implements IStorage {
  // Auth
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Datasets
  async createDataset(dataset: InsertDataset): Promise<Dataset> {
    const [d] = await db.insert(datasets).values(dataset).returning();
    return d;
  }

  async getDatasets(): Promise<Dataset[]> {
    return await db.select().from(datasets).orderBy(desc(datasets.uploadedAt));
  }

  async getDataset(id: number): Promise<Dataset | undefined> {
    const [d] = await db.select().from(datasets).where(eq(datasets.id, id));
    return d;
  }

  // Batches
  async createBatch(batch: InsertBatch): Promise<Batch> {
    const [b] = await db.insert(batches).values(batch).returning();
    return b;
  }

  async getBatches(): Promise<Batch[]> {
    return await db.select().from(batches).orderBy(desc(batches.timestamp));
  }

  async getAnomalies(): Promise<Batch[]> {
    return await db.select().from(batches).where(eq(batches.isAnomaly, true)).orderBy(desc(batches.timestamp));
  }

  async getGoldenBatch(): Promise<Batch | undefined> {
    const [b] = await db.select().from(batches).orderBy(desc(batches.performanceScore)).limit(1);
    return b;
  }

  async getBatchMetrics(): Promise<{
    totalBatches: number;
    averageEnergy: number;
    averageYield: number;
    anomalyCount: number;
  }> {
    const allBatches = await this.getBatches();
    if (allBatches.length === 0) {
      return { totalBatches: 0, averageEnergy: 0, averageYield: 0, anomalyCount: 0 };
    }

    const totalEnergy = allBatches.reduce((sum, b) => sum + b.energyConsumption, 0);
    const totalYield = allBatches.reduce((sum, b) => sum + b.yieldRate, 0);
    const anomalies = allBatches.filter(b => b.isAnomaly).length;

    return {
      totalBatches: allBatches.length,
      averageEnergy: totalEnergy / allBatches.length,
      averageYield: totalYield / allBatches.length,
      anomalyCount: anomalies,
    };
  }

  // Recommendations
  async createRecommendation(rec: InsertRecommendation): Promise<Recommendation> {
    const [r] = await db.insert(recommendations).values(rec).returning();
    return r;
  }

  async getRecommendations(): Promise<Recommendation[]> {
    return await db.select().from(recommendations);
  }

  // Predictions
  async createPrediction(pred: InsertPrediction): Promise<Prediction> {
    const [p] = await db.insert(predictions).values(pred).returning();
    return p;
  }

  async getPredictions(): Promise<Prediction[]> {
    return await db.select().from(predictions).orderBy(predictions.forecastTimestamp);
  }
}

export const storage = new DatabaseStorage();
