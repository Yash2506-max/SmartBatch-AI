import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { parseWithLogging } from "@/lib/zod-helper";

export function useCopilotQuery() {
  return useMutation({
    mutationFn: async (data: typeof api.copilot.query.input._type) => {
      const res = await fetch(api.copilot.query.path, {
        method: api.copilot.query.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to process query");
      return parseWithLogging(api.copilot.query.responses[200], await res.json(), "copilot.query");
    },
  });
}
