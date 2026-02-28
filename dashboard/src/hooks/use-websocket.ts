import { useEffect, useRef, useCallback } from "react";
import { localStorageHelper } from "@/lib/localstorage-helper";

const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:5000";

export const useWebsocket = (onMessage?: (data: any) => void) => {
  const socketRef = useRef<WebSocket | null>(null);
  const onMessageRef = useRef(onMessage);

  // Keep latest callback
  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    const token = localStorageHelper.get("token");
    if (!token) {
      console.warn("WebSocket: No token found");
      return;
    }

    const socket = new WebSocket(`${WS_URL}?type=dashboard&token=${token}`);
    socketRef.current = socket;

    socket.onopen = () => {
      console.log("Dashboard connected to WebSocket");
    };

    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessageRef.current?.(data);
      } catch {
        // Ignore non-JSON messages
      }
    };

    socket.onclose = (event) => {
      console.log("Dashboard disconnected:", event.reason);
      socketRef.current = null;
    };

    socket.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    return () => {
      if (
        socket.readyState === WebSocket.OPEN ||
        socket.readyState === WebSocket.CONNECTING
      ) {
        socket.close();
      }
    };
  }, []);

  // ✅ Send function
  const send = useCallback((payload: any) => {
    if (!socketRef.current) {
      console.warn("WebSocket not initialized");
      return;
    }

    if (socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(JSON.stringify(payload));
    } else {
      console.warn(
        "WebSocket not open. Current state:",
        socketRef.current.readyState,
      );
    }
  }, []);

  return { send };
};
