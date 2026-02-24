export interface Schedule {
  id: string;
  tenant_id: string;
  playlist_id: string;
  device_group_id: string;
  name: string;
  description: string | null;
  start_date: string;
  end_date: string;
  created_at: string;
  updated_at: string;

  // Relations (if returned by server)
  playlist?: {
    id: string;
    name: string;
  };
  device_group?: {
    id: string;
    name: string;
  };
}

export interface CreateScheduleData {
  playlist_id: string;
  device_group_id: string;
  name: string;
  description?: string;
  start_date: string;
  end_date: string;
}

export interface UpdateScheduleData extends Partial<CreateScheduleData> {}
