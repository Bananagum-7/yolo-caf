import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

interface ObjectEntry {
  name: string;
  count: number;
  confidence: number;
}

interface DetectionChartProps {
  objects: ObjectEntry[];
}

const COLORS = [
  "hsl(250, 80%, 60%)",
  "hsl(170, 70%, 45%)",
  "hsl(35, 90%, 55%)",
  "hsl(340, 75%, 55%)",
  "hsl(200, 75%, 50%)",
  "hsl(280, 65%, 55%)",
];

const DetectionChart = ({ objects }: DetectionChartProps) => {
  const data = objects.map((o) => ({
    name: o.name.charAt(0).toUpperCase() + o.name.slice(1),
    count: o.count,
    confidence: Math.round(o.confidence * 100),
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="h-52"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -16 }}>
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "0.5rem",
              fontSize: "0.8rem",
            }}
            formatter={(value: number, name: string) => {
              if (name === "count") return [value, "Count"];
              return [`${value}%`, "Confidence"];
            }}
          />
          <Bar dataKey="count" radius={[6, 6, 0, 0]} barSize={36}>
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} opacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default DetectionChart;
