import { useMetrics, useBatches } from "@/hooks/use-analytics";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { Activity, Battery, CheckCircle, AlertTriangle, Loader2 } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ScatterChart, Scatter, ZAxis
} from "recharts";
import { format } from "date-fns";

export default function DashboardOverview() {
  const { data: metrics, isLoading: isMetricsLoading } = useMetrics();
  const { data: batches, isLoading: isBatchesLoading } = useBatches();

  if (isMetricsLoading || isBatchesLoading) {
    return (
      <DashboardLayout>
        <div className="flex h-[60vh] items-center justify-center">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  const sortedBatches = batches ? [...batches].sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()) : [];
  
  const chartData = sortedBatches.map(b => ({
    time: format(new Date(b.timestamp), 'HH:mm'),
    energy: b.energyConsumption,
    yield: b.yieldRate,
    temperature: b.temperature,
    speed: b.machineSpeed,
    isAnomaly: b.isAnomaly
  }));

  const metricsCards = [
    { label: "Total Batches", value: metrics?.totalBatches || 0, icon: Activity, color: "text-primary" },
    { label: "Avg Energy (kWh)", value: metrics?.averageEnergy?.toFixed(1) || 0, icon: Battery, color: "text-secondary" },
    { label: "Avg Yield Rate", value: `${(metrics?.averageYield || 0).toFixed(1)}%`, icon: CheckCircle, color: "text-accent" },
    { label: "Anomalies Detected", value: metrics?.anomalyCount || 0, icon: AlertTriangle, color: "text-destructive" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">System Overview</h1>
          <p className="text-muted-foreground mt-1">Real-time telemetry and performance metrics.</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metricsCards.map((card, i) => (
            <GlassCard key={i} className="flex items-center gap-4">
              <div className={`p-4 rounded-xl bg-black/40 border border-white/5 ${card.color}`}>
                <card.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
                <p className="text-2xl font-bold font-display text-foreground">{card.value}</p>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GlassCard className="h-[400px] flex flex-col">
            <h3 className="text-lg font-display font-semibold mb-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" /> Yield Trend
            </h3>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} domain={['auto', 'auto']} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '12px' }}
                    itemStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Area type="monotone" dataKey="yield" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorYield)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard className="h-[400px] flex flex-col">
            <h3 className="text-lg font-display font-semibold mb-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary" /> Energy Consumption
            </h3>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--secondary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--secondary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} domain={['auto', 'auto']} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '12px' }}
                  />
                  <Area type="monotone" dataKey="energy" stroke="hsl(var(--secondary))" strokeWidth={2} fillOpacity={1} fill="url(#colorEnergy)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>

          <GlassCard className="h-[400px] flex flex-col lg:col-span-2">
            <h3 className="text-lg font-display font-semibold mb-6 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-accent" /> Temperature vs Yield (Anomaly Map)
            </h3>
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis type="number" dataKey="temperature" name="Temp" unit="°C" stroke="hsl(var(--muted-foreground))" />
                  <YAxis type="number" dataKey="yield" name="Yield" unit="%" stroke="hsl(var(--muted-foreground))" />
                  <ZAxis type="category" dataKey="isAnomaly" name="Anomaly" />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px' }} />
                  <Scatter name="Normal" data={chartData.filter(d => !d.isAnomaly)} fill="hsl(var(--accent))" opacity={0.6} />
                  <Scatter name="Anomaly" data={chartData.filter(d => d.isAnomaly)} fill="hsl(var(--destructive))" shape="star" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
