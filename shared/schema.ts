import { pgTable, text, serial, integer, real, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const datasets = pgTable("datasets", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  name: text("name").notNull(),
  filename: text("filename").notNull(),
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
});

export const batches = pgTable("batches", {
  id: serial("id").primaryKey(),
  datasetId: integer("dataset_id").references(() => datasets.id).notNull(),
  batchIdString: text("batch_id_string").notNull(),
  energyConsumption: real("energy_consumption").notNull(),
  carbonEmissions: real("carbon_emissions").notNull(),
  yieldRate: real("yield_rate").notNull(),
  machineSpeed: real("machine_speed").notNull(),
  temperature: real("temperature").notNull(),
  timestamp: timestamp("timestamp").notNull(),
  performanceScore: real("performance_score"),
  isAnomaly: boolean("is_anomaly").default(false),
});

export const recommendations = pgTable("recommendations", {
  id: serial("id").primaryKey(),
  batchId: integer("batch_id").references(() => batches.id).notNull(),
  recommendedTemperature: real("recommended_temperature").notNull(),
  recommendedMachineSpeed: real("recommended_machine_speed").notNull(),
  energyReductionPotential: real("energy_reduction_potential").notNull(),
  carbonReductionPotential: real("carbon_reduction_potential").notNull(),
  yieldImprovement: real("yield_improvement").notNull(),
});

export const predictions = pgTable("predictions", {
  id: serial("id").primaryKey(),
  datasetId: integer("dataset_id").references(() => datasets.id).notNull(),
  forecastTimestamp: timestamp("forecast_timestamp").notNull(),
  predictedYield: real("predicted_yield").notNull(),
  batchIndex: integer("batch_index").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertDatasetSchema = createInsertSchema(datasets).omit({
  id: true,
  uploadedAt: true,
});

export const insertBatchSchema = createInsertSchema(batches).omit({
  id: true,
});

export const insertRecommendationSchema = createInsertSchema(recommendations).omit({
  id: true,
});

export const insertPredictionSchema = createInsertSchema(predictions).omit({
  id: true,
});

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Dataset = typeof datasets.$inferSelect;
export type InsertDataset = z.infer<typeof insertDatasetSchema>;
export type Batch = typeof batches.$inferSelect;
export type InsertBatch = z.infer<typeof insertBatchSchema>;
export type Recommendation = typeof recommendations.$inferSelect;
export type InsertRecommendation = z.infer<typeof insertRecommendationSchema>;
export type Prediction = typeof predictions.$inferSelect;
export type InsertPrediction = z.infer<typeof insertPredictionSchema>;
