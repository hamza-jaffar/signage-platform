export interface Playlist {
  id: string;
  name: string;
  description: string | null;
  tenant_id: string;
  created_at: string;
  updated_at: string;
}

export interface PlaylistItem {
  id: string;
  playlist_id: string;
  media_id: string;
  duration: number;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface PlaylistWithItems extends Playlist {
  items: PlaylistItem[];
}
