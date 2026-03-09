import { Link } from "wouter";
import { motion } from "framer-motion";
import { Hexagon, Zap, ShieldAlert, LineChart, ChevronRight } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background overflow-hidden relative">
      {/* Background Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-accent/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Navigation */}
      <nav className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Hexagon className="w-8 h-8 text-primary" />
          <span className="font-display font-bold text-xl text-glow tracking-tight">SmartBatch AI</span>
        </div>
        <Link 
          href="/auth" 
          className="px-6 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary/10 transition-all font-medium backdrop-blur-md shadow-[0_0_15px_rgba(34,211,238,0.2)]"
        >
          System Login
        </Link>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Next-Gen Manufacturing AI
            </div>
            
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6">
              Optimize Every Batch. <br/>
              <span className="animated-gradient-text">Zero Compromise.</span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Harness deep learning to predict yields, reduce carbon emissions, and prevent anomalies before they happen. The ultimate digital twin for heavy industry.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                href="/auth"
                className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] hover:-translate-y-0.5"
              >
                Deploy System <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative animate-float"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 blur-3xl rounded-full" />
            <div className="relative glass-panel rounded-3xl p-6 border border-white/10 shadow-2xl">
              {/* Fake dashboard UI snippet */}
              <div className="flex justify-between items-center mb-6">
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground uppercase tracking-widest">Active Batch</div>
                  <div className="text-2xl font-display font-bold text-foreground">BX-9942</div>
                </div>
                <div className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent animate-spin" />
              </div>
              <div className="space-y-4">
                {[
                  { label: "Predicted Yield", val: "94.2%", color: "text-primary", bar: "w-[94%] bg-primary" },
                  { label: "Energy Usage", val: "Optimized", color: "text-secondary", bar: "w-[60%] bg-secondary" },
                  { label: "Anomaly Risk", val: "Low (1.2%)", color: "text-accent", bar: "w-[12%] bg-accent" },
                ].map((stat, i) => (
                  <div key={i} className="bg-black/30 rounded-lg p-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">{stat.label}</span>
                      <span className={`text-sm font-bold ${stat.color}`}>{stat.val}</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${stat.bar}`} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="mt-32 grid md:grid-cols-3 gap-8">
          {[
            { icon: LineChart, title: "Predictive Analytics", desc: "Forecast yields with 98% accuracy based on real-time sensory inputs." },
            { icon: ShieldAlert, title: "Anomaly Detection", desc: "Identify process deviations instantly using unsupervised learning models." },
            { icon: Zap, title: "Energy Optimization", desc: "Reduce carbon footprint without sacrificing production output." },
          ].map((feat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass-card hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 border border-primary/20">
                <feat.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-display font-bold mb-3">{feat.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
