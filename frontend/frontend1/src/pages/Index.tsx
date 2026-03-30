import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Sparkles, RotateCcw, Scan } from "lucide-react";
import { Button } from "@/components/ui/button";
import ImageUploader from "@/components/ImageUploader";
import DetectionResults from "@/components/DetectionResults";
import { toast } from "sonner";

interface DetectionResponse {
  objects_detected: number;
  counts: Record<string, number>;
  confidences?: Record<string, number>;
}

const Index = () => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DetectionResponse | null>(null);

  const handleImageSelect = (f: File) => {
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
  };

  const handleClear = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
  };

  const handleDetect = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("http://localhost:8000/detect", {
        method: "POST",
        body: form,
      });
      if (!res.ok) throw new Error("Detection failed");
      const data: DetectionResponse = await res.json();
      setResult(data);
      toast.success(`Detected ${data.objects_detected} object(s)!`);
    } catch {
      toast.error("Failed to connect to the detection API. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glow-bg min-h-screen">
      <div className="mx-auto max-w-2xl px-4 py-12 sm:py-20">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            Powered by YOLO
          </div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Smart Object <span className="gradient-text">Detector</span>
          </h1>
          <p className="mt-2 text-muted-foreground">
            Upload an image to detect objects using YOLO
          </p>
        </motion.header>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card-elevated space-y-5 p-6"
        >
          <ImageUploader
            onImageSelect={handleImageSelect}
            imagePreview={preview}
            onClear={handleClear}
          />

          {file && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
              <Button
                onClick={handleDetect}
                disabled={loading}
                className="flex-1 gap-2"
                style={{ background: "var(--gradient-primary)" }}
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Scan className="h-4 w-4" />
                )}
                {loading ? "Detecting…" : "Detect Objects"}
              </Button>
              <Button variant="outline" onClick={handleClear} className="gap-2">
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </motion.div>
          )}
        </motion.div>

        {/* Results */}
        {result && (
          <div className="mt-6">
            <DetectionResults result={result} />
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
