import { useQuery, useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { parseWithLogging } from "@/lib/zod-helper";

export function useForecast() {
  return useQuery({
    queryKey: [api.simulation.forecast.path],
    queryFn: async () => {
      const res = await fetch(api.simulation.forecast.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch forecast");
      return parseWithLogging(api.simulation.forecast.responses[200], await res.json(), "simulation.forecast");
    },
  });
}

export function usePredict() {
  return useMutation({
    mutationFn: async (data: typeof api.simulation.predict.input._type) => {
      const res = await fetch(api.simulation.predict.path, {
        method: api.simulation.predict.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to predict yield");
      return parseWithLogging(api.simulation.predict.responses[200], await res.json(), "simulation.predict");
    },
  });
}
