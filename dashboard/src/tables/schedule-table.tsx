import type { Schedule } from "@/types/schedule";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Edit, Trash, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { isValid } from "date-fns";
import { formatInTimeZone } from "date-fns-tz";

const ENV_TZ = import.meta.env.VITE_APP_TIMEZONE;
const TIMEZONE = (typeof ENV_TZ === "string" ? ENV_TZ : "UTC").replace(
  /^["']|["']$/g,
  "",
);

interface ScheduleTableProps {
  schedules: Schedule[];
  onEdit: (schedule: Schedule) => void;
  onDelete: (schedule: Schedule) => void;
}

export function ScheduleTable({
  schedules,
  onEdit,
  onDelete,
}: ScheduleTableProps) {
  const getStatusBadge = (startDate: string, endDate: string) => {
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (!isValid(start) || !isValid(end)) {
      return (
        <Badge
          variant="outline"
          className="bg-red-100 text-red-700 border-red-200"
        >
          Invalid
        </Badge>
      );
    }

    if (now < start) {
      return (
        <Badge
          variant="outline"
          className="bg-yellow-100 text-yellow-700 border-yellow-200"
        >
          Scheduled
        </Badge>
      );
    } else if (now > end) {
      return (
        <Badge
          variant="outline"
          className="bg-gray-100 text-gray-700 border-gray-200"
        >
          Expired
        </Badge>
      );
    } else {
      return (
        <Badge
          variant="outline"
          className="bg-green-100 text-green-700 border-green-200"
        >
          Active
        </Badge>
      );
    }
  };

  const formatDateSafely = (dateStr: string) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    if (!isValid(date)) return "Invalid Date";
    try {
      return formatInTimeZone(date, TIMEZONE, "MMM d, h:mm a");
    } catch (error) {
      console.error("Timezone formatting error:", error);
      return "Tz Error";
    }
  };

  return (
    <div className="rounded-md border bg-white shadow-xs">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Playlist</TableHead>
            <TableHead>Device Group</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Duration</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {schedules.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-24 text-center text-muted-foreground"
              >
                No schedules found.
              </TableCell>
            </TableRow>
          ) : (
            schedules.map((schedule) => (
              <TableRow
                key={schedule.id}
                className="hover:bg-muted/50 transition-colors"
              >
                <TableCell className="font-medium">
                  <div className="flex flex-col">
                    <span>{schedule.name}</span>
                    <span className="text-xs text-muted-foreground font-normal truncate max-w-[200px]">
                      {schedule.description || "No description"}
                    </span>
                  </div>
                </TableCell>
                <TableCell>{schedule.playlist?.name || "N/A"}</TableCell>
                <TableCell>{schedule.device_group?.name || "N/A"}</TableCell>
                <TableCell>
                  {getStatusBadge(schedule.start_date, schedule.end_date)}
                </TableCell>
                <TableCell>
                  <div className="flex flex-col text-xs gap-1">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-muted-foreground" />
                      <span>{formatDateSafely(schedule.start_date)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span>{formatDateSafely(schedule.end_date)}</span>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-[160px]">
                      <DropdownMenuItem onClick={() => onEdit(schedule)}>
                        <Edit className="mr-2 h-4 w-4" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => onDelete(schedule)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash className="mr-2 h-4 w-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
