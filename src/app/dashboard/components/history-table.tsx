import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface Prediction {
    id: string;
    crop: string;
    reason: string;
    inputs: {
        temperature: number;
        humidity: number;
        rainfall: number;
        soilType: string;
    };
    createdAt: string;
}

type HistoryTableProps = {
  predictions: Prediction[];
};

export default function HistoryTable({ predictions }: HistoryTableProps) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Crop</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Temperature</TableHead>
            <TableHead>Rainfall</TableHead>
            <TableHead>Soil</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {predictions.map((p) => (
            <TableRow key={p.id}>
              <TableCell className="font-medium">{p.crop}</TableCell>
              <TableCell>{p.createdAt}</TableCell>
              <TableCell>{p.inputs.temperature}°C</TableCell>
              <TableCell>{p.inputs.rainfall} mm</TableCell>
              <TableCell>
                <Badge variant="secondary">{p.inputs.soilType}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
