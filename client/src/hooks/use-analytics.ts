import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { parseWithLogging } from "@/lib/zod-helper";

export function useMetrics() {
  return useQuery({
    queryKey: [api.analytics.metrics.path],
    queryFn: async () => {
      const res = await fetch(api.analytics.metrics.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch metrics");
      return parseWithLogging(api.analytics.metrics.responses[200], await res.json(), "analytics.metrics");
    },
  });
}

export function useBatches() {
  return useQuery({
    queryKey: [api.analytics.batches.path],
    queryFn: async () => {
      const res = await fetch(api.analytics.batches.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch batches");
      return parseWithLogging(api.analytics.batches.responses[200], await res.json(), "analytics.batches");
    },
  });
}

export function useAnomalies() {
  return useQuery({
    queryKey: [api.analytics.anomalies.path],
    queryFn: async () => {
      const res = await fetch(api.analytics.anomalies.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch anomalies");
      return parseWithLogging(api.analytics.anomalies.responses[200], await res.json(), "analytics.anomalies");
    },
  });
}

export function useGoldenBatch() {
  return useQuery({
    queryKey: [api.analytics.goldenBatch.path],
    queryFn: async () => {
      const res = await fetch(api.analytics.goldenBatch.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch golden batch");
      return parseWithLogging(api.analytics.goldenBatch.responses[200], await res.json(), "analytics.goldenBatch");
    },
  });
}

export function useRecommendations() {
  return useQuery({
    queryKey: [api.analytics.recommendations.path],
    queryFn: async () => {
      const res = await fetch(api.analytics.recommendations.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch recommendations");
      return parseWithLogging(api.analytics.recommendations.responses[200], await res.json(), "analytics.recommendations");
    },
  });
}
