import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MoreVertical,
  Monitor,
  MonitorOff,
  Edit2,
  Trash2,
  ExternalLink,
  AlertCircle,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DeviceGroup } from "@/types/group";
import { Link } from "react-router-dom";

interface DeviceGroupCardProps {
  group: DeviceGroup;
  onEdit: (group: DeviceGroup) => void;
  onDelete: (group: DeviceGroup) => void;
  onAlert: (group: DeviceGroup) => void;
}

const DeviceGroupCard = ({
  group,
  onEdit,
  onDelete,
  onAlert,
}: DeviceGroupCardProps) => {
  return (
    <Card className="hover:border-primary/50 transition-colors">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex flex-col">
          <CardTitle className="text-xl font-bold">{group.name}</CardTitle>
          <CardDescription>
            Created {new Date(group.created_at).toLocaleDateString()}
          </CardDescription>
        </div>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(group)}>
                <Edit2 className="mr-2 h-4 w-4" /> Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(group)}
                className="text-destructive focus:text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="flex flex-col gap-1 p-3 rounded-lg bg-green-50 dark:bg-green-950/30">
            <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
              <Monitor className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Online
              </span>
            </div>
            <span className="text-2xl font-bold">{group.online_devices}</span>
          </div>
          <div className="flex flex-col gap-1 p-3 rounded-lg bg-slate-50 dark:bg-slate-900/50">
            <div className="flex items-center gap-2 text-slate-500">
              <MonitorOff className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Offline
              </span>
            </div>
            <span className="text-2xl font-bold">{group.offline_devices}</span>
          </div>
        </div>
        <div className="mt-6 flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 text-xs h-9 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
            onClick={() => onAlert(group)}
          >
            <AlertCircle className="mr-1.5 h-3.5 w-3.5" /> Alert
          </Button>
          <Button variant="outline" className="flex-1 text-xs h-9" asChild>
            <Link to={`/groups/${group.id}`}>
              <ExternalLink className="mr-2 h-3.5 w-3.5" /> View Details
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default DeviceGroupCard;
