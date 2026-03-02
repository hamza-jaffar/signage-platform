import { WebSocket } from "ws";

export interface ClientWebSocket extends WebSocket {
  isAlive?: boolean;
  token?: string;
  type?: "player" | "dashboard";
}
