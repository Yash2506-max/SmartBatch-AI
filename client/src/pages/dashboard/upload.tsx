import { useState } from "react";
import { useUploadDataset } from "@/hooks/use-datasets";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { UploadCloud, FileText, CheckCircle2, Loader2 } from "lucide-react";
import Papa from "papaparse";

export default function UploadPage() {
  const uploadMutation = useUploadDataset();
  const [file, setFile] = useState<File | null>(null);
  const [datasetName, setDatasetName] = useState("");
  const [status, setStatus] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      if (!datasetName) {
        setDatasetName(e.target.files[0].name.replace('.csv', ''));
      }
    }
  };

  const handleUpload = () => {
    if (!file || !datasetName) return;
    setStatus("Parsing CSV...");

    Papa.parse(file, {
      header: true,
      dynamicTyping: true,
      skipEmptyLines: true,
      complete: async (results) => {
        setStatus("Uploading to Data Core...");
        
        // Transform data to match API schema exactly
        const formattedData = results.data.map((row: any) => ({
          batch_id: String(row.batch_id || row.batchId || row.id || `BAT-${Math.floor(Math.random()*1000)}`),
          energy_consumption: Number(row.energy_consumption || row.energy || 0),
          carbon_emissions: Number(row.carbon_emissions || row.carbon || 0),
          yield_rate: Number(row.yield_rate || row.yield || 0),
          machine_speed: Number(row.machine_speed || row.speed || 0),
          temperature: Number(row.temperature || row.temp || 0),
          timestamp: new Date(row.timestamp || Date.now()).toISOString(),
        }));

        try {
          await uploadMutation.mutateAsync({
            name: datasetName,
            data: formattedData
          });
          setStatus("Upload Complete. Analysis generated.");
          setFile(null);
          setDatasetName("");
        } catch (e) {
          setStatus("Error uploading dataset.");
        }
      },
      error: () => {
        setStatus("Failed to parse CSV file.");
      }
    });
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Ingest Data</h1>
          <p className="text-muted-foreground mt-1">Upload historical CSV logs to train the SmartBatch models.</p>
        </div>

        <GlassCard className="p-8">
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Dataset Identifier</label>
              <input
                type="text"
                value={datasetName}
                onChange={(e) => setDatasetName(e.target.value)}
                placeholder="e.g. Q3_Production_Log"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/50 transition-all"
              />
            </div>

            <div className="border-2 border-dashed border-white/10 rounded-2xl p-12 text-center hover:border-primary/50 transition-colors relative bg-black/20 group">
              <input 
                type="file" 
                accept=".csv" 
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div className="flex flex-col items-center pointer-events-none">
                {file ? (
                  <>
                    <FileText className="w-12 h-12 text-primary mb-4" />
                    <h3 className="text-lg font-medium text-foreground">{file.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{(file.size / 1024).toFixed(1)} KB</p>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <UploadCloud className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground">Drag & Drop CSV File</h3>
                    <p className="text-sm text-muted-foreground mt-1">or click to browse local files</p>
                  </>
                )}
              </div>
            </div>

            <button
              onClick={handleUpload}
              disabled={!file || !datasetName || uploadMutation.isPending}
              className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg hover:shadow-primary/30 transition-all flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {uploadMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <UploadCloud className="w-5 h-5" />}
              {uploadMutation.isPending ? "Processing..." : "Ingest Dataset"}
            </button>

            {status && (
              <div className="mt-4 p-4 bg-background border border-white/10 rounded-xl flex items-center gap-3">
                {status.includes("Complete") ? (
                  <CheckCircle2 className="w-5 h-5 text-secondary" />
                ) : status.includes("Error") ? (
                  <Loader2 className="w-5 h-5 text-destructive" />
                ) : (
                  <Loader2 className="w-5 h-5 text-primary animate-spin" />
                )}
                <span className={status.includes("Error") ? "text-destructive" : "text-foreground"}>{status}</span>
              </div>
            )}
          </div>
        </GlassCard>
      </div>
    </DashboardLayout>
  );
}
