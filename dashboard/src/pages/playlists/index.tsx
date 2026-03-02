import { useState, useEffect } from "react";
import AppLayout from "@/layouts/app-layout.tsx";
import type { BreadcrumbItem } from "@/types";
import { useFetch } from "@/hooks/use-fetch.tsx";
import type { Playlist } from "@/types/playlist";
import { Button } from "@/components/ui/button";
import {
  PlusCircle,
  Loader2,
  ListMusic,
  MoreVertical,
  Edit2,
  Trash2,
  ExternalLink,
  Clock,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardAction,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link } from "react-router-dom";
import { AlertModal } from "@/modals/alert-modal";
import { localStorageHelper } from "@/lib/localstorage-helper";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

const breadcrumbs: BreadcrumbItem[] = [
  { title: "Dashboard", href: "/" },
  { title: "Playlists", href: "/playlists" },
];

const PlaylistIndex = () => {
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPlaylist, setSelectedPlaylist] = useState<
    Playlist | undefined
  >();
  const [openAlertModal, setOpenAlertModal] = useState(false);

  const { data, loading } = useFetch<Playlist[]>(
    `${SERVER_BASE_URL}/api/playlist`,
    { isProtected: true },
  );

  useEffect(() => {
    if (data) {
      setPlaylists(data);
    }
  }, [data]);

  const handleDeleteClick = (playlist: Playlist) => {
    setSelectedPlaylist(playlist);
    setOpenAlertModal(true);
  };

  const handleDelete = async () => {
    if (!selectedPlaylist) return;

    try {
      const response = await fetch(
        `${SERVER_BASE_URL}/api/playlist/delete/${selectedPlaylist.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorageHelper.get("token")}`,
          },
        },
      );

      if (!response.ok) throw new Error("Failed to delete playlist");

      toast.success("Playlist deleted successfully");
      setPlaylists((prev) => prev.filter((p) => p.id !== selectedPlaylist.id));
    } catch (error) {
      console.error(error);
      toast.error("Delete failed.");
    } finally {
      setOpenAlertModal(false);
      setSelectedPlaylist(undefined);
    }
  };

  const filteredPlaylists = playlists.filter(
    (playlist) =>
      playlist.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (playlist.description &&
        playlist.description.toLowerCase().includes(searchQuery.toLowerCase())),
  );

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl text-gray-800 font-semibold tracking-tight flex items-center gap-2">
            <ListMusic className="h-8 w-8 text-primary" />
            Playlists
          </h1>
          <p className="mt-1 text-sm text-muted-foreground max-w-xl">
            Create and manage media sequences to display on your devices.
          </p>
        </div>
        <Button asChild className="w-full sm:w-auto">
          <Link to="/playlists/create">
            <PlusCircle className="mr-2 h-4 w-4" /> Create Playlist
          </Link>
        </Button>
      </div>

      <div className="flex items-center gap-2 mb-6">
        <div className="relative w-full sm:max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search playlists..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {loading && playlists.length === 0 ? (
        <div className="flex items-center justify-center p-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : filteredPlaylists.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlaylists.map((playlist) => (
            <Card
              key={playlist.id}
              className="hover:border-primary/50 transition-colors shadow-sm"
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="flex flex-col">
                  <CardTitle className="text-xl font-bold truncate max-w-[200px]">
                    {playlist.name}
                  </CardTitle>
                  <CardDescription className="flex items-center gap-1 mt-1">
                    <Clock className="h-3 w-3" />
                    {new Date(playlist.created_at).toLocaleDateString()}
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
                      <DropdownMenuItem asChild>
                        <Link to={`/playlists/edit/${playlist.id}`}>
                          <Edit2 className="mr-2 h-4 w-4" /> Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => handleDeleteClick(playlist)}
                        className="text-destructive focus:text-destructive"
                      >
                        <Trash2 className="mr-2 h-4 w-4" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </CardAction>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2 min-h-[40px] mb-4">
                  {playlist.description || "No description provided."}
                </p>
                <Button
                  variant="outline"
                  className="w-full text-xs h-9"
                  asChild
                >
                  <Link to={`/playlists/edit/${playlist.id}`}>
                    <ExternalLink className="mr-2 h-3.5 w-3.5" /> View Editor
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="p-12 border-2 border-dashed rounded-xl flex flex-col items-center justify-center text-muted-foreground bg-muted/20">
          {searchQuery ? (
            <>
              <Search className="h-12 w-12 mb-4 opacity-20" />
              <p className="text-lg font-medium">
                No playlists match "{searchQuery}"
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
              <ListMusic className="h-12 w-12 mb-4 opacity-20" />
              <p className="text-lg font-medium">No playlists found</p>
              <p className="text-sm">
                Create your first playlist to start scheduling content.
              </p>
              <Button variant="outline" asChild className="mt-4">
                <Link to="/playlists/create">
                  <PlusCircle className="mr-2 h-4 w-4" /> Create First Playlist
                </Link>
              </Button>
            </>
          )}
        </div>
      )}

      <AlertModal
        open={openAlertModal}
        onOpenChange={setOpenAlertModal}
        title="Delete Playlist"
        description={`Are you sure you want to delete "${selectedPlaylist?.name}"? This action cannot be undone.`}
        action={handleDelete}
      />
    </AppLayout>
  );
};

export default PlaylistIndex;
