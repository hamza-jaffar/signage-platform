export interface DeviceTypes {
    id?: string
    tenant_id?: string
    name: string
    location: string
    device_token?: string
    status?: string
    last_seen?: string
    pairing_code?: number
    pairing_expires_at?: string
    current_media_id?: string
    created_at?: string
    updated_at?: string
}
