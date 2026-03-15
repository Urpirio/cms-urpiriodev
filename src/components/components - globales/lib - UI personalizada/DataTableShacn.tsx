import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

interface TypeTable {
  Header: string[];
  children: React.ReactNode;
  loading?: boolean;
}

export const DataTableShacn = (props: TypeTable) => {
  const TableHead = () => {
    return (
      <TableHeader>
        <TableRow className="border-b border-white/8 bg-[#111111] hover:bg-[#111111] ">
          {props.Header.map((header, index) => (
            <TableCell
              className={cn("text-xs py-3  font-semibold uppercase tracking-widest text-gray-500",index == 0 && "px-5")}
              key={index}
            >
              {header}
            </TableCell>
          ))}
        </TableRow>
      </TableHeader>
    );
  };

  if (props.loading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-14 animate-pulse rounded-2xl bg-white/5" />
        ))}
      </div>
    );
  }

  if (!props.children) {
    return <p className="text-sm text-gray-600">No hay datos disponibles.</p>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-white/8">
      <Table>
        <TableHead />
        <TableBody>{props.children}</TableBody>
      </Table>
    </div>
  );
};
