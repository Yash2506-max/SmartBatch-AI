import { useGoldenBatch, useRecommendations } from "@/hooks/use-analytics";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { Award, Zap, Thermometer, Gauge, Loader2 } from "lucide-react";

export default function RecommendationsPage() {
  const { data: goldenBatch, isLoading: isGBLoading } = useGoldenBatch();
  const { data: recommendations, isLoading: isRecLoading } = useRecommendations();

  if (isGBLoading || isRecLoading) {
    return (
      <DashboardLayout>
        <div className="flex h-[60vh] items-center justify-center">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Optimization Prescriptions</h1>
          <p className="text-muted-foreground mt-1">AI-generated parameter tuning for maximum efficiency.</p>
        </div>

        {goldenBatch && (
          <GlassCard variant="neon" className="bg-primary/5">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-primary/20 rounded-xl">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-display font-bold text-glow">Golden Batch Profile</h2>
                <p className="text-sm text-primary/80 font-mono">Reference ID: {goldenBatch.batchIdString}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-xl bg-black/40">
                <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Peak Yield</div>
                <div className="text-2xl font-bold text-foreground">{goldenBatch.yieldRate.toFixed(1)}%</div>
              </div>
              <div className="p-4 rounded-xl bg-black/40">
                <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Optimal Temp</div>
                <div className="text-2xl font-bold text-foreground">{goldenBatch.temperature.toFixed(1)}°C</div>
              </div>
              <div className="p-4 rounded-xl bg-black/40">
                <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Ideal Speed</div>
                <div className="text-2xl font-bold text-foreground">{goldenBatch.machineSpeed.toFixed(1)} RPM</div>
              </div>
              <div className="p-4 rounded-xl bg-black/40">
                <div className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">Energy Cons.</div>
                <div className="text-2xl font-bold text-foreground">{goldenBatch.energyConsumption.toFixed(1)} kWh</div>
              </div>
            </div>
          </GlassCard>
        )}

        <h3 className="text-xl font-display font-semibold mt-10 mb-4">Live Parameter Adjustments</h3>
        <div className="grid gap-4">
          {recommendations?.map((rec) => (
            <GlassCard key={rec.id} className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-secondary/30">
              <div className="flex-1 space-y-4 w-full">
                <div className="flex gap-4">
                  <div className="flex-1 bg-black/20 p-3 rounded-lg border border-white/5">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                      <Thermometer className="w-4 h-4" /> Set Temp
                    </div>
                    <div className="text-lg font-bold text-foreground">{rec.recommendedTemperature.toFixed(1)}°C</div>
                  </div>
                  <div className="flex-1 bg-black/20 p-3 rounded-lg border border-white/5">
                    <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
                      <Gauge className="w-4 h-4" /> Set Speed
                    </div>
                    <div className="text-lg font-bold text-foreground">{rec.recommendedMachineSpeed.toFixed(1)} RPM</div>
                  </div>
                </div>
              </div>
              
              <div className="flex-1 flex gap-4 items-center md:justify-end w-full">
                <div className="text-right">
                  <div className="text-sm text-secondary font-medium">+{rec.yieldImprovement.toFixed(2)}% Yield</div>
                  <div className="text-xs text-muted-foreground mt-1">Projected Gain</div>
                </div>
                <div className="w-px h-10 bg-white/10 mx-2" />
                <div className="text-right">
                  <div className="text-sm text-accent font-medium">-{rec.energyReductionPotential.toFixed(2)} kWh</div>
                  <div className="text-xs text-muted-foreground mt-1">Energy Saving</div>
                </div>
                <button className="ml-4 px-6 py-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-lg hover:bg-secondary hover:text-secondary-foreground transition-all shadow-[0_0_10px_rgba(20,184,166,0.1)]">
                  Apply Values
                </button>
              </div>
            </GlassCard>
          ))}
          {recommendations?.length === 0 && (
            <div className="text-center p-12 text-muted-foreground bg-white/5 rounded-2xl border border-white/10">
              No active recommendations at this time. Current parameters are optimized.
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
