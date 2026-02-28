export const websocketService = {
  connect: (token: string) => {
    const ws: WebSocket = new WebSocket(
      `${import.meta.env.VITE_WS_URL}?token=${token}`,
    );
    const commandCallbacks: Array<(command: any) => void> = [];

    ws.onopen = () => {
      ws.send(JSON.stringify({ type: "device.register" }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        commandCallbacks.forEach((cb) => cb(data));
      } catch (err) {}
    };

    ws.onclose = (event) => {
      console.log("WebSocket disconnected", event.reason);
    };

    ws.onerror = (err) => {
      console.error("WebSocket error:", err);
    };

    return {
      disconnect: () => {
        ws.close();
      },
      onCommand: (callback: (command: any) => void) => {
        commandCallbacks.push(callback);
      },
      sendCommand: (payload: any) => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify(payload));
        } else {
          console.warn("WebSocket not open, cannot send command");
        }
      },
    };
  },
};
