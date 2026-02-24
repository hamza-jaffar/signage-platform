import { useState, useEffect, type ChangeEvent } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AppLayout from "@/layouts/app-layout.tsx";
import type { BreadcrumbItem } from "@/types";
import { useFetch } from "@/hooks/use-fetch.tsx";
import type { PlaylistWithItems } from "@/types/playlist";
import { Button } from "@/components/ui/button";
import { 
    PlusCircle, 
    Loader2, 
    ListMusic, 
    ArrowLeft, 
    Save, 
    Trash2, 
    GripVertical,
    Film
} from "lucide-react";
import { 
    DndContext, 
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragEndEvent
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { restrictToVerticalAxis } from '@dnd-kit/modifiers';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { localStorageHelper } from "@/lib/localstorage-helper";
import MediaSelectModal from "@/modals/playlists/media-select-modal";
import type { Media } from "@/types/media";
import { Textarea } from "@/components/ui/textarea";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

const SortableItem = ({ item, index, onRemove, onDurationChange }: any) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id: item.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        zIndex: isDragging ? 2 : 1,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
            <div 
                ref={setNodeRef}
                style={style}
                className="flex items-center gap-4 p-4 border rounded-xl bg-card hover:border-primary/30 transition-all group relative"
            >
                <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-1 -ml-1 hover:bg-muted rounded text-muted-foreground">
                    <GripVertical className="h-5 w-5" />
                </div>
                
                <div className="flex h-16 w-16 min-w-[64px] items-center justify-center rounded-lg bg-muted overflow-hidden border">
                    {item.media?.type?.startsWith("image") ? (
                        <img src={item.media.file_path} className="h-full w-full object-cover" />
                    ) : (
                        <Film className="h-8 w-8 text-muted-foreground/50" />
                    )}
                </div>

                <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold truncate">
                        {item.media?.filename || `Media ID: ${item.media_id}`}
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-2">
                            <Label className="text-[10px] uppercase font-black text-muted-foreground/60 tracking-widest">
                                Duration (s)
                            </Label>
                            <Input 
                                type="number" 
                                value={item.duration} 
                                onChange={(e: ChangeEvent<HTMLInputElement>) => onDurationChange(item.id, parseInt(e.target.value))}
                                className="h-7 w-16 text-xs text-center font-bold"
                            />
                        </div>
                        <span className="text-[10px] uppercase font-black text-primary/60 tracking-widest bg-primary/5 px-2 py-0.5 rounded border border-primary/10">
                            Position: {index + 1}
                        </span>
                    </div>
                </div>

                <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => onRemove(item.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                >
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
    );
};

const PlaylistEditor = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const isEdit = !!id;

    const [loading, setLoading] = useState(false);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [items, setItems] = useState<any[]>([]);
    const [openMediaModal, setOpenMediaModal] = useState(false);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const { data: playlistData, loading: fetchingPlaylist } = useFetch<PlaylistWithItems>(
        isEdit ? `${SERVER_BASE_URL}/api/playlist/single/${id}` : "",
        { isProtected: true }
    );

    useEffect(() => {
        if (playlistData) {
            setName(playlistData.name);
            setDescription(playlistData.description || "");
            setItems(playlistData.items || []);
        }
    }, [playlistData]);

    const handleSave = async () => {
        if (!name) {
            toast.error("Playlist name is required");
            return;
        }

        setLoading(true);
        try {
            const url = isEdit 
                ? `${SERVER_BASE_URL}/api/playlist/edit/${id}` 
                : `${SERVER_BASE_URL}/api/playlist/store`;
            
            const response = await fetch(url, {
                method: isEdit ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorageHelper.get("token")}`,
                },
                body: JSON.stringify({
                    name,
                    description,
                    medias: items.map((item, index) => ({
                        id: item.media_id,
                        duration: item.duration,
                        display_order: index + 1
                    }))
                }),
            });

            if (!response.ok) throw new Error("Failed to save playlist");

            toast.success(`Playlist ${isEdit ? "updated" : "created"} successfully`);
            navigate("/playlists");
        } catch (error) {
            console.error(error);
            toast.error("Failed to save playlist");
        } finally {
            setLoading(true);
        }
    };

    const handleAddMedia = (selectedMedia: Media[]) => {
        const newItems = selectedMedia.map((media, index) => ({
            id: `temp-${Date.now()}-${index}`,
            media_id: media.id,
            media: media, // Full media object for display
            duration: 10,
            display_order: items.length + index + 1
        }));
        setItems(prev => [...prev, ...newItems]);
    };

    const handleRemoveItem = (tempId: string) => {
        setItems(prev => prev.filter(item => item.id !== tempId));
    };

    const handleDurationChange = (tempId: string, duration: number) => {
        setItems(prev => prev.map(item => 
            item.id === tempId ? { ...item, duration: Math.max(1, isNaN(duration) ? 1 : duration) } : item
        ));
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (over && active.id !== over.id) {
            setItems((items) => {
                const oldIndex = items.findIndex((i) => i.id === active.id);
                const newIndex = items.findIndex((i) => i.id === over.id);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    };

    const breadcrumbs: BreadcrumbItem[] = [
        { title: "Dashboard", href: "/" },
        { title: "Playlists", href: "/playlists" },
        { title: isEdit ? "Edit Playlist" : "Create Playlist", href: isEdit ? `/playlists/edit/${id}` : "/playlists/create" }
    ]

    if (fetchingPlaylist) {
        return (
            <AppLayout breadcrumbs={breadcrumbs}>
                <div className="flex items-center justify-center p-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="mb-8">
                <Button variant="ghost" className="mb-4 pl-0" onClick={() => navigate("/playlists")}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Playlists
                </Button>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl text-gray-800 font-semibold tracking-tight flex items-center gap-2">
                            <ListMusic className="h-8 w-8 text-primary" />
                            {isEdit ? `Edit: ${name}` : "Create New Playlist"}
                        </h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Configure your media sequence and playback settings.
                        </p>
                    </div>
                    <Button onClick={handleSave} disabled={loading} className="w-full sm:w-auto min-w-[120px]">
                        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                        {isEdit ? "Save Changes" : "Create Playlist"}
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Playlist Details</CardTitle>
                            <CardDescription>Basic information about this sequence.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Playlist Name</Label>
                                <Input 
                                    id="name" 
                                    value={name} 
                                    onChange={(e) => setName(e.target.value)} 
                                    placeholder="e.g. Morning Promo"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Description (Optional)</Label>
                                <Textarea
                                    id="description" 
                                    value={description} 
                                    onChange={(e) => setDescription(e.target.value)} 
                                    placeholder="Describe the purpose of this playlist..."
                                    rows={4}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="lg:col-span-2">
                    <Card className="min-h-[400px]">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <div>
                                <CardTitle>Playlist Items</CardTitle>
                                <CardDescription>Manage the media and duration in this sequence.</CardDescription>
                            </div>
                            <Button variant="outline" size="sm" onClick={() => setOpenMediaModal(true)}>
                                <PlusCircle className="mr-2 h-4 w-4" /> Add Media
                            </Button>
                        </CardHeader>
                        <CardContent>
                            {items.length > 0 ? (
                                <DndContext 
                                    sensors={sensors}
                                    collisionDetection={closestCenter}
                                    onDragEnd={handleDragEnd}
                                    modifiers={[restrictToVerticalAxis]}
                                >
                                    <SortableContext 
                                        items={items.map(i => i.id)}
                                        strategy={verticalListSortingStrategy}
                                    >
                                        <div className="space-y-3">
                                            {items.map((item, index) => (
                                                <SortableItem 
                                                    key={item.id} 
                                                    item={item} 
                                                    index={index} 
                                                    onRemove={handleRemoveItem}
                                                    onDurationChange={handleDurationChange}
                                                />
                                            ))}
                                        </div>
                                    </SortableContext>
                                </DndContext>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
                                    <ListMusic className="h-12 w-12 mb-4 opacity-10" />
                                    <p>No media items added yet.</p>
                                    <p className="text-sm">Click "Add Media" to start building your sequence.</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>

            <MediaSelectModal 
                open={openMediaModal} 
                onOpenChange={setOpenMediaModal} 
                onSelect={handleAddMedia} 
            />
        </AppLayout>
    );
};

export default PlaylistEditor;
