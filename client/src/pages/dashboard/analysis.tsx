import { useAnomalies } from "@/hooks/use-analytics";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { AlertOctagon, Loader2 } from "lucide-react";
import { format } from "date-fns";

export default function AnalysisPage() {
  const { data: anomalies, isLoading } = useAnomalies();

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">AI Analysis</h1>
          <p className="text-muted-foreground mt-1">Deep learning anomaly detection and root cause isolation.</p>
        </div>

        {isLoading ? (
          <div className="flex justify-center p-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
        ) : (
          <GlassCard className="overflow-hidden p-0">
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-black/20">
              <div className="flex items-center gap-3">
                <AlertOctagon className="text-destructive w-6 h-6" />
                <h2 className="text-xl font-display font-semibold">Detected Anomalies</h2>
              </div>
              <span className="bg-destructive/10 text-destructive text-sm px-3 py-1 rounded-full font-medium border border-destructive/20">
                {anomalies?.length || 0} Issues Found
              </span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/5 text-muted-foreground text-sm uppercase tracking-wider">
                    <th className="px-6 py-4 font-medium">Batch ID</th>
                    <th className="px-6 py-4 font-medium">Time</th>
                    <th className="px-6 py-4 font-medium">Score</th>
                    <th className="px-6 py-4 font-medium">Yield</th>
                    <th className="px-6 py-4 font-medium">Energy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {anomalies?.length === 0 && (
                    <tr><td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">System functioning optimally. No anomalies detected.</td></tr>
                  )}
                  {anomalies?.map((item) => (
                    <tr key={item.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-6 py-4 font-mono text-destructive">{item.batchIdString}</td>
                      <td className="px-6 py-4 text-sm">{format(new Date(item.timestamp), 'PP pp')}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-full h-2 bg-white/5 rounded-full w-24">
                            <div className="h-full bg-destructive rounded-full" style={{ width: `${(item.performanceScore || 0) * 10}%` }} />
                          </div>
                          <span className="text-xs">{item.performanceScore?.toFixed(1)}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">{item.yieldRate.toFixed(1)}%</td>
                      <td className="px-6 py-4 text-sm font-medium">{item.energyConsumption.toFixed(1)} kWh</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        )}
      </div>
    </DashboardLayout>
  );
}
