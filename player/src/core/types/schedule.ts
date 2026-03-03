export interface Media {
  id: string;
  type: string;
  filename: string;
  media_file_path: string;
  checksum: string | null;
}

export interface PlaylistItem {
  id: string;
  duration: number;
  display_order: number;
  media: Media;
}

export interface Schedule {
  id: string;
  name: string;
  playlist: {
    id: string;
    name: string;
  };
  items: PlaylistItem[];
}
