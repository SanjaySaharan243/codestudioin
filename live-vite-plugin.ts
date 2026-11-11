import type { IncomingMessage } from "node:http";
import type { Duplex } from "node:stream";
import type { Plugin } from "vite";

/** Reject stale clients instead of letting an old tab create a paid voice session. */
export function liveVoiceDev(): Plugin {
  let dispose = () => {};
  return {
    name: "retired-live-voice",
    apply: "serve",
    configureServer(server) {
      const httpServer = server.httpServer;
      if (!httpServer) return;
      const upgrade = (request: IncomingMessage, socket: Duplex) => {
        if (request.url?.split("?", 1)[0] !== "/api/live") return;
        socket.on("error", () => {});
        if (!socket.destroyed) socket.end("HTTP/1.1 410 Gone\r\nConnection: close\r\nContent-Length: 0\r\n\r\n");
      };
      httpServer.on("upgrade", upgrade);
      dispose = () => { httpServer.off("upgrade", upgrade); };
      httpServer.once("close", dispose);
    },
    closeBundle() { dispose(); },
  };
}
