import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { parseWithLogging } from "@/lib/zod-helper";

export function useDatasets() {
  return useQuery({
    queryKey: [api.datasets.list.path],
    queryFn: async () => {
      const res = await fetch(api.datasets.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch datasets");
      return parseWithLogging(api.datasets.list.responses[200], await res.json(), "datasets.list");
    },
  });
}

export function useUploadDataset() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: typeof api.datasets.upload.input._type) => {
      const res = await fetch(api.datasets.upload.path, {
        method: api.datasets.upload.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to upload dataset");
      return parseWithLogging(api.datasets.upload.responses[201], await res.json(), "datasets.upload");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.datasets.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.analytics.metrics.path] });
    },
  });
}
