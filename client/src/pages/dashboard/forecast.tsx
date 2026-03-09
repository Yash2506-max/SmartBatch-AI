import { useForecast } from "@/hooks/use-simulation";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { TrendingUp, Loader2 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { format } from "date-fns";

export default function ForecastPage() {
  const { data: forecast, isLoading } = useForecast();

  const chartData = forecast?.map((f, i) => ({
    batch: `Future +${f.batchIndex}`,
    time: format(new Date(f.forecastTimestamp), 'HH:mm'),
    predictedYield: f.predictedYield
  })) || [];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Yield Forecasting</h1>
          <p className="text-muted-foreground mt-1">Predictive horizon for the next production cycles.</p>
        </div>

        <GlassCard className="h-[500px] flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-6 h-6 text-accent" />
            <h3 className="text-xl font-display font-semibold">10-Batch Horizon</h3>
          </div>
          
          {isLoading ? (
            <div className="flex-1 flex justify-center items-center"><Loader2 className="w-8 h-8 animate-spin text-accent" /></div>
          ) : (
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="batch" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} domain={['auto', 'auto']} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '12px' }}
                    labelStyle={{ color: 'hsl(var(--muted-foreground))' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="predictedYield" 
                    name="Predicted Yield %"
                    stroke="hsl(var(--accent))" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#colorForecast)" 
                    activeDot={{ r: 6, fill: "hsl(var(--accent))", stroke: "#000", strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
