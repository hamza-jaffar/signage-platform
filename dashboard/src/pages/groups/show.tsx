import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import AppLayout from "@/layouts/app-layout.tsx";
import type { BreadcrumbItem } from "@/types";
import { useFetch } from "@/hooks/use-fetch.tsx";
import type { DeviceGroup } from "@/types/group";
import type { DeviceTypes } from "@/types/device";
import { Button } from "@/components/ui/button";
import { 
    Loader2, 
    LayoutGrid, 
    Monitor, 
    MonitorOff, 
    Trash2, 
    ArrowLeft,
    MonitorSmartphone,
    Clock,
    PlusCircle
} from "lucide-react";
import AddDeviceToGroupModal from "@/modals/groups/add-device-modal";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { localStorageHelper } from "@/lib/localstorage-helper";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

interface GroupDetail extends DeviceGroup {
    members: DeviceTypes[];
}

const GroupShow = () => {
    const { id } = useParams<{ id: string }>();
    const [group, setGroup] = useState<GroupDetail | null>(null);
    const [openAddModal, setOpenAddModal] = useState(false);

    const { data, loading, refetch } = useFetch<GroupDetail>(
        `${SERVER_BASE_URL}/api/device-group/single/${id}`,
        { isProtected: true }
    );

    useEffect(() => {
        if (data) {
            setGroup(data);
        }
    }, [data]);

    const handleRemoveMember = async (deviceId: string) => {
        try {
            const response = await fetch(
                `${SERVER_BASE_URL}/api/device-group/remove-member/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorageHelper.get("token")}`,
                    },
                    body: JSON.stringify({ device_id: deviceId }),
                }
            );

            if (!response.ok) throw new Error("Failed to remove member");

            toast.success("Device removed from group");
            refetch();
        } catch (error) {
            console.error(error);
            toast.error("Failed to remove device.");
        }
    };

    const handleBulkAdd = async (deviceIds: string[]) => {
        try {
            const response = await fetch(
                `${SERVER_BASE_URL}/api/device-group/add-members/${id}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorageHelper.get("token")}`,
                    },
                    body: JSON.stringify({ device_ids: deviceIds }),
                }
            );

            if (!response.ok) throw new Error("Failed to add devices");

            toast.success(`${deviceIds.length} devices added to group`);
            refetch();
        } catch (error) {
            console.error(error);
            toast.error("Failed to add devices.");
        }
    };

    if (loading && !group) {
        return (
            <AppLayout breadcrumbs={[]}>
                <div className="flex items-center justify-center p-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            </AppLayout>
        );
    }

    if (!group) {
        return (
            <AppLayout breadcrumbs={[]}>
                <div className="text-center p-12">
                    <h2 className="text-2xl font-bold">Group not found</h2>
                    <Button variant="link" asChild>
                        <Link to="/groups"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Groups</Link>
                    </Button>
                </div>
            </AppLayout>
        );
    }

    const breadcrumbs: BreadcrumbItem[] = [
        { title: "Dashboard", href: "/" },
        { title: "Device Groups", href: "/groups" },
        { title: group.name, href: `/groups/${group.id}` }
    ]

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="mb-8">
                <Button variant="ghost" className="mb-4 pl-0" asChild>
                    <Link to="/groups"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Groups</Link>
                </Button>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl text-gray-800 font-semibold tracking-tight flex items-center gap-2">
                            <LayoutGrid className="h-8 w-8 text-primary" />
                            {group.name}
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage devices and assignments for this group.
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription>Total Devices</CardDescription>
                        <CardTitle className="text-3xl">{group.members?.length || 0}</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription className="flex items-center gap-2">
                            <Monitor className="h-3.5 w-3.5 text-green-500" /> Online
                        </CardDescription>
                        <CardTitle className="text-3xl text-green-600">
                            {group.members?.filter(m => m.status === "online").length || 0}
                        </CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardDescription className="flex items-center gap-2">
                            <MonitorOff className="h-3.5 w-3.5 text-slate-400" /> Offline
                        </CardDescription>
                        <CardTitle className="text-3xl text-slate-500">
                             {group.members?.filter(m => m.status === "offline").length || 0}
                        </CardTitle>
                    </CardHeader>
                </Card>
            </div>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Group Members</CardTitle>
                        <CardDescription>Devices currently assigned to this group</CardDescription>
                    </div>
                    <Button onClick={() => setOpenAddModal(true)} className="h-9">
                         <PlusCircle className="mr-2 h-4 w-4" /> Add Devices
                    </Button>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Device Name</TableHead>
                                <TableHead>Location</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Last Seen</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {group.members && group.members.length > 0 ? (
                                group.members.map((device) => (
                                    <TableRow key={device.id}>
                                        <TableCell className="font-medium underline-offset-4 hover:underline text-primary">
                                            <Link to={`/devices/${device.id}`} className="flex items-center gap-2">
                                                <MonitorSmartphone className="h-4 w-4" />
                                                {device.name}
                                            </Link>
                                        </TableCell>
                                        <TableCell>{device.location}</TableCell>
                                        <TableCell>
                                            <Badge variant={device.status === 'online' ? 'default' : 'secondary'} className={device.status === 'online' ? 'bg-green-100 text-green-700 hover:bg-green-100' : ''}>
                                                {device.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground text-sm">
                                            <div className="flex items-center gap-1">
                                                <Clock className="h-3.5 w-3.5" />
                                                {device.last_seen ? new Date(device.last_seen).toLocaleString() : "Never"}
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button 
                                                variant="ghost" 
                                                size="icon" 
                                                className="text-destructive hover:text-destructive hover:bg-destructive/10"
                                                onClick={() => handleRemoveMember(device.id!)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                        No devices in this group.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {group && (
                <AddDeviceToGroupModal 
                    open={openAddModal} 
                    onOpenChange={setOpenAddModal} 
                    groupId={group.id}
                    existingMemberIds={group.members?.map(m => m.id!) || []}
                    onAdd={handleBulkAdd}
                />
            )}
        </AppLayout>
    );
};

export default GroupShow;
