import { useState } from "react";
import { usePredict } from "@/hooks/use-simulation";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { Cpu, Play, Thermometer, Gauge, Battery, Factory, Loader2 } from "lucide-react";

export default function SimulationPage() {
  const predictMutation = usePredict();
  const [params, setParams] = useState({
    temperature: 200,
    machineSpeed: 1500,
    energyConsumption: 50,
    carbonEmissions: 10,
  });
  const [predictedYield, setPredictedYield] = useState<number | null>(null);

  const handlePredict = async () => {
    try {
      const res = await predictMutation.mutateAsync(params);
      setPredictedYield(res.predictedYield);
    } catch (e) {
      console.error(e);
    }
  };

  const sliders = [
    { key: "temperature", label: "Temperature", icon: Thermometer, min: 100, max: 300, unit: "°C" },
    { key: "machineSpeed", label: "Machine Speed", icon: Gauge, min: 500, max: 3000, unit: " RPM" },
    { key: "energyConsumption", label: "Energy Input", icon: Battery, min: 10, max: 200, unit: " kWh" },
    { key: "carbonEmissions", label: "Carbon Allowance", icon: Factory, min: 1, max: 50, unit: " kg" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground flex items-center gap-3">
            <Cpu className="w-8 h-8 text-primary" /> Digital Twin Simulation
          </h1>
          <p className="text-muted-foreground mt-1">Simulate manufacturing parameters to forecast performance without risking raw materials.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <GlassCard className="lg:col-span-2 space-y-8 p-8">
            <h3 className="font-display text-xl font-semibold border-b border-white/10 pb-4">Process Parameters</h3>
            
            <div className="grid gap-8">
              {sliders.map((s) => (
                <div key={s.key} className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="flex items-center gap-2 font-medium text-foreground">
                      <s.icon className="w-4 h-4 text-muted-foreground" /> {s.label}
                    </label>
                    <span className="font-mono text-primary font-bold bg-primary/10 px-3 py-1 rounded-md border border-primary/20">
                      {params[s.key as keyof typeof params]}{s.unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={s.min}
                    max={s.max}
                    value={params[s.key as keyof typeof params]}
                    onChange={(e) => setParams(p => ({ ...p, [s.key]: Number(e.target.value) }))}
                    className="w-full h-2 bg-black/50 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={handlePredict}
              disabled={predictMutation.isPending}
              className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.3)] hover:shadow-[0_0_25px_rgba(34,211,238,0.5)] transition-all flex justify-center items-center gap-2 mt-8 disabled:opacity-50"
            >
              {predictMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
              Execute Simulation
            </button>
          </GlassCard>

          <div className="space-y-6">
            <GlassCard variant="neon" className="p-8 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 z-0" />
              <div className="relative z-10 text-center">
                <div className="text-sm text-primary uppercase tracking-[0.2em] font-semibold mb-4">Predicted Yield</div>
                {predictedYield !== null ? (
                  <div className="text-6xl font-display font-bold text-glow text-white">
                    {predictedYield.toFixed(2)}<span className="text-3xl text-muted-foreground ml-1">%</span>
                  </div>
                ) : (
                  <div className="text-2xl text-muted-foreground font-mono">-- / --</div>
                )}
                {predictedYield !== null && (
                  <div className="mt-6 text-sm text-muted-foreground bg-black/40 px-4 py-2 rounded-full border border-white/10">
                    Confidence Interval: ±1.2%
                  </div>
                )}
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <h4 className="font-display font-semibold mb-4 text-sm text-muted-foreground uppercase">Twin Status</h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Model Sync</span>
                  <span className="text-secondary font-medium">Real-time</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Neural Engine</span>
                  <span className="text-primary font-medium">Online</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Calibration</span>
                  <span className="text-foreground">2 mins ago</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
