import { motion } from "framer-motion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ObjectEntry {
  name: string;
  count: number;
  confidence: number;
}

interface ObjectTableProps {
  objects: ObjectEntry[];
}

const ConfidenceBadge = ({ value }: { value: number }) => {
  const pct = Math.round(value * 100);
  const color =
    pct >= 80
      ? "bg-accent/15 text-accent"
      : pct >= 50
      ? "bg-yellow-500/15 text-yellow-600"
      : "bg-destructive/15 text-destructive";

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums ${color}`}>
      {pct}%
    </span>
  );
};

const ObjectTable = ({ objects }: ObjectTableProps) => {
  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="font-semibold text-foreground">Object</TableHead>
            <TableHead className="text-center font-semibold text-foreground">Confidence</TableHead>
            <TableHead className="text-right font-semibold text-foreground">Count</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {objects.map((obj, i) => (
            <motion.tr
              key={obj.name}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="border-b border-border last:border-0"
            >
              <TableCell className="font-medium capitalize">{obj.name}</TableCell>
              <TableCell className="text-center">
                <ConfidenceBadge value={obj.confidence} />
              </TableCell>
              <TableCell className="text-right tabular-nums">{obj.count}</TableCell>
            </motion.tr>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default ObjectTable;
