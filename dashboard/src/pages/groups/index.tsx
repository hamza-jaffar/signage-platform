import { useState, useEffect } from "react";
import AppLayout from "@/layouts/app-layout.tsx";
import type { BreadcrumbItem } from "@/types";
import { useFetch } from "@/hooks/use-fetch.tsx";
import type { DeviceGroup } from "@/types/group";
import { Button } from "@/components/ui/button";
import { PlusCircle, Loader2, LayoutGrid } from "lucide-react";
import DeviceGroupCard from "@/sections/groups/device-group-card";
import DeviceGroupModal from "@/modals/groups/group-modal";
import { AlertModal } from "@/modals/alert-modal";
import { GroupAlertModal } from "@/modals/groups/group-alert-modal";
import { localStorageHelper } from "@/lib/localstorage-helper";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useWebsocket } from "@/hooks/use-websocket";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

const breadcrumbs: BreadcrumbItem[] = [
  { title: "Dashboard", href: "/" },
  { title: "Device Groups", href: "/groups" },
];

const GroupIndex = () => {
  const [groups, setGroups] = useState<DeviceGroup[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState<DeviceGroup | undefined>();
  const [openAlertModal, setOpenAlertModal] = useState(false);
  const [openEmergencyModal, setOpenEmergencyModal] = useState(false);
  const [alertTargetGroup, setAlertTargetGroup] = useState<
    DeviceGroup | undefined
  >();

  const { data, loading, refetch } = useFetch<DeviceGroup[]>(
    `${SERVER_BASE_URL}/api/device-group`,
    { isProtected: true },
  );

  useWebsocket((message) => {
    if (message.type === "DEVICE_GROUP_UPDATE") {
      setGroups(message.payload);
    }
  });

  useEffect(() => {
    if (data) {
      setGroups(data);
    }
  }, [data]);

  const handleCreate = () => {
    setSelectedGroup(undefined);
    setOpenModal(true);
  };

  const handleEdit = (group: DeviceGroup) => {
    setSelectedGroup(group);
    setOpenModal(true);
  };

  const handleDeleteClick = (group: DeviceGroup) => {
    setSelectedGroup(group);
    setOpenAlertModal(true);
  };

  const handleAlertClick = (group: DeviceGroup) => {
    setAlertTargetGroup(group);
    setOpenEmergencyModal(true);
  };

  const handleSubmit = async (
    formData: { name: string },
    mode: "create" | "edit",
  ) => {
    try {
      const url =
        mode === "create"
          ? `${SERVER_BASE_URL}/api/device-group/store`
          : `${SERVER_BASE_URL}/api/device-group/edit/${selectedGroup?.id}`;

      const response = await fetch(url, {
        method: mode === "create" ? "POST" : "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorageHelper.get("token")}`,
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to save group");

      toast.success(
        `Group ${mode === "create" ? "created" : "updated"} successfully`,
      );
      refetch();
    } catch (error) {
      console.error(error);
      toast.error("An error occurred. Please try again.");
    }
  };

  const handleDelete = async () => {
    if (!selectedGroup) return;

    try {
      const response = await fetch(
        `${SERVER_BASE_URL}/api/device-group/delete/${selectedGroup.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorageHelper.get("token")}`,
          },
        },
      );

      if (!response.ok) throw new Error("Failed to delete group");

      toast.success("Group deleted successfully");
      setGroups((prev) => prev.filter((g) => g.id !== selectedGroup.id));
    } catch (error) {
      console.error(error);
      toast.error("Delete failed.");
    } finally {
      setOpenAlertModal(false);
      setSelectedGroup(undefined);
    }
  };

  const filteredGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl text-gray-800 font-semibold tracking-tight flex items-center gap-2">
            <LayoutGrid className="h-8 w-8 text-primary" />
            Device Groups
          </h1>
          <p className="mt-1 text-sm text-muted-foreground max-w-xl">
            Manage your devices in logical groups for easier playlist assignment
            and monitoring.
          </p>
        </div>
        <Button onClick={handleCreate} className="w-full sm:w-auto">
          <PlusCircle className="mr-2 h-4 w-4" /> Add New Group
        </Button>
      </div>

      <div className="flex items-center gap-2 mb-6">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search groups..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {loading && groups.length === 0 ? (
        <div className="flex items-center justify-center p-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : filteredGroups.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group) => (
            <DeviceGroupCard
              key={group.id}
              group={group}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
              onAlert={handleAlertClick}
            />
          ))}
        </div>
      ) : (
        <div className="p-12 border-2 border-dashed rounded-xl flex flex-col items-center justify-center text-muted-foreground bg-muted/20">
          {searchQuery ? (
            <>
              <Search className="h-12 w-12 mb-4 opacity-20" />
              <p className="text-lg font-medium">
                No device groups match "{searchQuery}"
              </p>
              <Button
                variant="outline"
                onClick={() => setSearchQuery("")}
                className="mt-4"
              >
                Clear Search
              </Button>
            </>
          ) : (
            <>
              <LayoutGrid className="h-12 w-12 mb-4 opacity-20" />
              <p className="text-lg font-medium">No device groups found</p>
              <p className="text-sm">
                Create your first group to start organizing your screens.
              </p>
              <Button variant="outline" onClick={handleCreate} className="mt-4">
                <PlusCircle className="mr-2 h-4 w-4" /> Create First Group
              </Button>
            </>
          )}
        </div>
      )}

      <DeviceGroupModal
        open={openModal}
        onOpenChange={setOpenModal}
        onSubmit={handleSubmit}
        initialValue={selectedGroup}
        mode={selectedGroup ? "edit" : "create"}
      />

      {openAlertModal && selectedGroup && (
        <AlertModal
          open={openAlertModal}
          onOpenChange={setOpenAlertModal}
          title="Delete Device Group"
          description={`Are you sure you want to delete "${selectedGroup.name}"? This action will not delete the devices, but they will be unassigned from this group.`}
          action={handleDelete}
        />
      )}

      {alertTargetGroup && (
        <GroupAlertModal
          open={openEmergencyModal}
          onOpenChange={setOpenEmergencyModal}
          groupId={alertTargetGroup.id}
          groupName={alertTargetGroup.name}
        />
      )}
    </AppLayout>
  );
};

export default GroupIndex;
