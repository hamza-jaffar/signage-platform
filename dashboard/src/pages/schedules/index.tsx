import { useState, useEffect } from "react";
import AppLayout from "@/layouts/app-layout.tsx";
import type { BreadcrumbItem } from "@/types";
import { ScheduleTable } from "@/tables/schedule-table";
import { ScheduleDialog } from "@/modals/schedule-dialog";
import { Button } from "@/components/ui/button";
import { PlusCircle, Loader2, CalendarRange } from "lucide-react";
import { useFetch } from "@/hooks/use-fetch";
import type { Schedule } from "@/types/schedule";
import { AlertModal } from "@/modals/alert-modal";
import { toast } from "sonner";
import { localStorageHelper } from "@/lib/localstorage-helper";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

const breadcrumbs: BreadcrumbItem[] = [
  { title: "Dashboard", href: "/" },
  { title: "Schedules", href: "/schedules" },
];

const ScheduleIndex = () => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState<
    Schedule | undefined
  >();
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [scheduleToDelete, setScheduleToDelete] = useState<
    Schedule | undefined
  >();

  const { data, loading, refetch } = useFetch<Schedule[]>(
    `${SERVER_BASE_URL}/api/schedule/all`,
    { isProtected: true },
  );

  useEffect(() => {
    if (data) {
      setSchedules(data);
    }
  }, [data]);

  const handleCreate = () => {
    setSelectedSchedule(undefined);
    setIsDialogOpen(true);
  };

  const handleEdit = (schedule: Schedule) => {
    setSelectedSchedule(schedule);
    setIsDialogOpen(true);
  };

  const handleDeleteClick = (schedule: Schedule) => {
    setScheduleToDelete(schedule);
    setIsAlertOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!scheduleToDelete) return;

    try {
      const response = await fetch(
        `${SERVER_BASE_URL}/api/schedule/${scheduleToDelete.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorageHelper.get("token")}`,
          },
        },
      );

      if (!response.ok) throw new Error("Failed to delete schedule");

      toast.success("Schedule deleted successfully");
      setSchedules((prev) => prev.filter((s) => s.id !== scheduleToDelete.id));
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete schedule");
    } finally {
      setIsAlertOpen(false);
      setScheduleToDelete(undefined);
    }
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl text-gray-800 font-semibold tracking-tight flex items-center gap-2">
            <CalendarRange className="h-8 w-8 text-primary" />
            Schedules
          </h1>
          <p className="mt-1 text-sm text-muted-foreground max-w-xl">
            Manage when and where your playlists are played.
          </p>
        </div>
        <Button onClick={handleCreate} className="w-full sm:w-auto">
          <PlusCircle className="mr-2 h-4 w-4" /> Create Schedule
        </Button>
      </div>

      {loading && schedules.length === 0 ? (
        <div className="flex items-center justify-center p-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <ScheduleTable
          schedules={schedules}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
        />
      )}

      <ScheduleDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        schedule={selectedSchedule}
        onSuccess={refetch}
      />

      <AlertModal
        open={isAlertOpen}
        onOpenChange={setIsAlertOpen}
        title="Delete Schedule"
        description={`Are you sure you want to delete "${scheduleToDelete?.name}"? This action cannot be undone.`}
        action={handleDeleteConfirm}
      />
    </AppLayout>
  );
};

export default ScheduleIndex;
