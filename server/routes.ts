import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";
import { db } from "./db";
import { users } from "@shared/schema";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // NOTE: In a real app, you would use passport or express-session for real authentication.
  // For this MVP, we will simulate auth by just returning a dummy user or creating one.
  
  app.post(api.auth.register.path, async (req, res) => {
    try {
      const input = api.auth.register.input.parse(req.body);
      const existing = await storage.getUserByUsername(input.username);
      if (existing) {
        return res.status(400).json({ message: "Username already exists" });
      }
      const user = await storage.createUser(input);
      res.status(201).json(user);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message, field: err.errors[0].path.join('.') });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  app.post(api.auth.login.path, async (req, res) => {
    try {
      const input = api.auth.login.input.parse(req.body);
      const user = await storage.getUserByUsername(input.username);
      if (!user || user.password !== input.password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
      res.status(200).json(user);
    } catch (err) {
      res.status(400).json({ message: "Bad request" });
    }
  });

  app.post(api.auth.logout.path, async (req, res) => {
    res.status(200).json({ message: "Logged out" });
  });

  app.get(api.auth.me.path, async (req, res) => {
    // Mock user
    res.status(200).json({ id: 1, username: "admin", password: "password" });
  });

  // Datasets
  app.get(api.datasets.list.path, async (req, res) => {
    const datasets = await storage.getDatasets();
    res.json(datasets);
  });

  app.post(api.datasets.upload.path, async (req, res) => {
    try {
      const input = api.datasets.upload.input.parse(req.body);
      
      const dataset = await storage.createDataset({
        userId: 1, // Mock user ID
        name: input.name,
        filename: "upload.csv"
      });

      // Process batches
      for (const b of input.data) {
        // Simple mock AI scoring
        const score = (b.yield_rate / 100) * 50 + (1 - b.energy_consumption / 1000) * 25 + (1 - b.carbon_emissions / 100) * 25;
        const isAnomaly = b.energy_consumption > 800 || b.carbon_emissions > 80 || b.yield_rate < 85;

        const batch = await storage.createBatch({
          datasetId: dataset.id,
          batchIdString: b.batch_id,
          energyConsumption: b.energy_consumption,
          carbonEmissions: b.carbon_emissions,
          yieldRate: b.yield_rate,
          machineSpeed: b.machine_speed,
          temperature: b.temperature,
          timestamp: new Date(b.timestamp),
          performanceScore: score,
          isAnomaly: isAnomaly
        });

        // Generate mock recommendation if it's not a golden batch
        if (score < 90) {
          await storage.createRecommendation({
            batchId: batch.id,
            recommendedTemperature: b.temperature * 0.95,
            recommendedMachineSpeed: b.machine_speed * 1.05,
            energyReductionPotential: b.energy_consumption * 0.1,
            carbonReductionPotential: b.carbon_emissions * 0.15,
            yieldImprovement: (100 - b.yield_rate) * 0.5
          });
        }
      }

      res.status(201).json(dataset);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ message: err.errors[0].message });
      } else {
        res.status(500).json({ message: "Failed to process dataset" });
      }
    }
  });

  // Analytics
  app.get(api.analytics.metrics.path, async (req, res) => {
    const metrics = await storage.getBatchMetrics();
    res.json(metrics);
  });

  app.get(api.analytics.batches.path, async (req, res) => {
    const batches = await storage.getBatches();
    res.json(batches);
  });

  app.get(api.analytics.anomalies.path, async (req, res) => {
    const anomalies = await storage.getAnomalies();
    res.json(anomalies);
  });

  app.get(api.analytics.goldenBatch.path, async (req, res) => {
    const goldenBatch = await storage.getGoldenBatch();
    res.json(goldenBatch || null);
  });

  app.get(api.analytics.recommendations.path, async (req, res) => {
    const recs = await storage.getRecommendations();
    res.json(recs);
  });

  // Simulation
  app.post(api.simulation.predict.path, async (req, res) => {
    try {
      const input = api.simulation.predict.input.parse(req.body);
      
      // Mock ML model predicting yield based on parameters
      // Higher temp and speed generally increase yield but to a point
      const baseYield = 85;
      const tempFactor = (input.temperature - 150) * 0.1;
      const speedFactor = (input.machineSpeed - 100) * 0.05;
      const penaltyFactor = (input.energyConsumption > 600) ? -2 : 0;
      
      let predictedYield = baseYield + tempFactor + speedFactor + penaltyFactor;
      // Cap between 0 and 100
      predictedYield = Math.max(0, Math.min(100, predictedYield));

      res.json({ predictedYield });
    } catch (err) {
      res.status(400).json({ message: "Invalid input" });
    }
  });

  app.get(api.simulation.forecast.path, async (req, res) => {
    let predictionsList = await storage.getPredictions();
    
    // Generate dummy predictions if empty
    if (predictionsList.length === 0) {
      const datasets = await storage.getDatasets();
      if (datasets.length > 0) {
        let baseYield = 90;
        let now = new Date();
        for (let i = 1; i <= 10; i++) {
          baseYield += (Math.random() * 4 - 2); // Random walk
          baseYield = Math.max(0, Math.min(100, baseYield));
          
          now = new Date(now.getTime() + 1000 * 60 * 60 * 24); // +1 day
          
          await storage.createPrediction({
            datasetId: datasets[0].id,
            forecastTimestamp: now,
            predictedYield: baseYield,
            batchIndex: i
          });
        }
        predictionsList = await storage.getPredictions();
      }
    }
    
    res.json(predictionsList);
  });

  // AI Copilot
  app.post(api.copilot.query.path, async (req, res) => {
    try {
      const input = api.copilot.query.input.parse(req.body);
      
      // Get some context
      const metrics = await storage.getBatchMetrics();
      const goldenBatch = await storage.getGoldenBatch();
      
      const systemPrompt = `You are SmartBatch AI Copilot, an industrial manufacturing assistant. 
Current metrics:
- Total batches: ${metrics.totalBatches}
- Average Energy: ${metrics.averageEnergy.toFixed(2)} kWh
- Average Yield: ${metrics.averageYield.toFixed(2)}%
- Anomalies: ${metrics.anomalyCount}
- Golden Batch ID: ${goldenBatch?.batchIdString || 'N/A'} (Yield: ${goldenBatch?.yieldRate || 'N/A'}%, Temp: ${goldenBatch?.temperature || 'N/A'}C, Speed: ${goldenBatch?.machineSpeed || 'N/A'} units/hr)

Answer the user's question concisely and professionally, like a data scientist / engineer.`;

      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: input.query }
        ]
      });

      res.json({ response: response.choices[0].message.content || "I couldn't generate a response." });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Failed to generate AI response" });
    }
  });

  seedDatabase().catch(console.error);

  return httpServer;
}

async function seedDatabase() {
  const usersList = await db.select().from(users);
  if (usersList.length === 0) {
    const user = await storage.createUser({ username: "admin", password: "password" });
    
    const dataset = await storage.createDataset({
      userId: user.id,
      name: "Q1 Production Data",
      filename: "q1_production.csv"
    });

    let now = new Date();
    for (let i = 1; i <= 30; i++) {
      now = new Date(now.getTime() - 1000 * 60 * 60 * 4); // -4 hours
      
      // Generate somewhat realistic data
      const isAnomaly = Math.random() < 0.1;
      const energy = isAnomaly ? 850 + Math.random() * 200 : 400 + Math.random() * 200;
      const carbon = isAnomaly ? 85 + Math.random() * 20 : 40 + Math.random() * 30;
      const yieldRate = isAnomaly ? 75 + Math.random() * 10 : 92 + Math.random() * 7;
      const temp = 145 + Math.random() * 20;
      const speed = 90 + Math.random() * 30;
      
      const score = (yieldRate / 100) * 50 + (1 - energy / 1000) * 25 + (1 - carbon / 100) * 25;

      const batch = await storage.createBatch({
        datasetId: dataset.id,
        batchIdString: `BATCH-${2024000 + i}`,
        energyConsumption: energy,
        carbonEmissions: carbon,
        yieldRate: yieldRate,
        machineSpeed: speed,
        temperature: temp,
        timestamp: now,
        performanceScore: score,
        isAnomaly: isAnomaly
      });

      if (score < 88 && !isAnomaly) {
        await storage.createRecommendation({
          batchId: batch.id,
          recommendedTemperature: temp > 155 ? temp - 5 : temp + 5,
          recommendedMachineSpeed: speed > 110 ? speed - 10 : speed + 10,
          energyReductionPotential: energy * 0.12,
          carbonReductionPotential: carbon * 0.15,
          yieldImprovement: (100 - yieldRate) * 0.6
        });
      }
    }
  }
}
