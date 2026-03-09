import { z } from 'zod';
import { insertUserSchema, users, datasets, batches, recommendations, predictions } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

export const api = {
  auth: {
    register: {
      method: 'POST' as const,
      path: '/api/auth/register' as const,
      input: insertUserSchema,
      responses: {
        201: z.custom<typeof users.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    login: {
      method: 'POST' as const,
      path: '/api/auth/login' as const,
      input: insertUserSchema,
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: errorSchemas.unauthorized,
      },
    },
    logout: {
      method: 'POST' as const,
      path: '/api/auth/logout' as const,
      responses: {
        200: z.object({ message: z.string() }),
      },
    },
    me: {
      method: 'GET' as const,
      path: '/api/auth/me' as const,
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: errorSchemas.unauthorized,
      },
    },
  },
  datasets: {
    list: {
      method: 'GET' as const,
      path: '/api/datasets' as const,
      responses: {
        200: z.array(z.custom<typeof datasets.$inferSelect>()),
      },
    },
    upload: {
      method: 'POST' as const,
      path: '/api/datasets' as const,
      input: z.object({
        name: z.string(),
        data: z.array(z.object({
          batch_id: z.string(),
          energy_consumption: z.number(),
          carbon_emissions: z.number(),
          yield_rate: z.number(),
          machine_speed: z.number(),
          temperature: z.number(),
          timestamp: z.string(),
        })),
      }),
      responses: {
        201: z.custom<typeof datasets.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
  analytics: {
    metrics: {
      method: 'GET' as const,
      path: '/api/analytics/metrics' as const,
      responses: {
        200: z.object({
          totalBatches: z.number(),
          averageEnergy: z.number(),
          averageYield: z.number(),
          anomalyCount: z.number(),
        }),
      },
    },
    batches: {
      method: 'GET' as const,
      path: '/api/analytics/batches' as const,
      responses: {
        200: z.array(z.custom<typeof batches.$inferSelect>()),
      },
    },
    anomalies: {
      method: 'GET' as const,
      path: '/api/analytics/anomalies' as const,
      responses: {
        200: z.array(z.custom<typeof batches.$inferSelect>()),
      },
    },
    goldenBatch: {
      method: 'GET' as const,
      path: '/api/analytics/golden-batch' as const,
      responses: {
        200: z.custom<typeof batches.$inferSelect>().nullable(),
      },
    },
    recommendations: {
      method: 'GET' as const,
      path: '/api/analytics/recommendations' as const,
      responses: {
        200: z.array(z.custom<typeof recommendations.$inferSelect>()),
      },
    },
  },
  simulation: {
    predict: {
      method: 'POST' as const,
      path: '/api/simulation/predict' as const,
      input: z.object({
        temperature: z.number(),
        machineSpeed: z.number(),
        energyConsumption: z.number(),
        carbonEmissions: z.number(),
      }),
      responses: {
        200: z.object({
          predictedYield: z.number(),
        }),
      },
    },
    forecast: {
      method: 'GET' as const,
      path: '/api/simulation/forecast' as const,
      responses: {
        200: z.array(z.custom<typeof predictions.$inferSelect>()),
      },
    },
  },
  copilot: {
    query: {
      method: 'POST' as const,
      path: '/api/copilot/query' as const,
      input: z.object({
        query: z.string(),
      }),
      responses: {
        200: z.object({
          response: z.string(),
        }),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
