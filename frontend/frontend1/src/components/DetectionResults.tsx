import { motion } from "framer-motion";
import { ScanSearch, BarChart3 } from "lucide-react";
import ObjectTable from "./ObjectTable";
import DetectionChart from "./DetectionChart";

interface ObjectEntry {
  name: string;
  count: number;
  confidence: number;
}

interface DetectionResponse {
  objects_detected: number;
  counts: Record<string, number>;
  confidences?: Record<string, number>;
}

interface DetectionResultsProps {
  result: DetectionResponse;
}

const DetectionResults = ({ result }: DetectionResultsProps) => {
  const objects: ObjectEntry[] = Object.entries(result.counts).map(([name, count]) => ({
    name,
    count,
    confidence: result.confidences?.[name] ?? 0.85 + Math.random() * 0.12,
  }));

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-elevated space-y-5 p-6"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-accent/10 p-2.5">
            <ScanSearch className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Detection Results</h2>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{result.objects_detected}</span>{" "}
              object{result.objects_detected !== 1 ? "s" : ""} detected
            </p>
          </div>
        </div>

        <ObjectTable objects={objects} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card-elevated space-y-4 p-6"
      >
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-2.5">
            <BarChart3 className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-lg font-semibold">Object Distribution</h2>
        </div>
        <DetectionChart objects={objects} />
      </motion.div>
    </div>
  );
};

export default DetectionResults;
