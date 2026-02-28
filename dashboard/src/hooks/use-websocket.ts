import { useEffect, useRef } from "react";
import { localStorageHelper } from "@/lib/localstorage-helper";

const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:5000";

export const useWebsocket = (onMessage?: (data: any) => void) => {
  const onMessageRef = useRef(onMessage);

  useEffect(() => {
    onMessageRef.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    const token = localStorageHelper.get("token");
    if (!token) {
      console.warn("WebSocket: No token found in localStorage");
      return;
    }

    const socket = new WebSocket(`${WS_URL}?type=dashboard&token=${token}`);

    socket.onopen = () => {
      console.log("Dashboard connected to WebSocket");
    };

    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (onMessageRef.current) {
          onMessageRef.current(data);
        }
      } catch (error) {
        // Silently skip non-JSON messages (like server greeting)
      }
    };

    socket.onclose = (event) => {
      console.log("Dashboard disconnected from WebSocket:", event.reason);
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
  }, []); // Only connect once on mount
};
