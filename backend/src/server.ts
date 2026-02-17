import http from "http";
import { Server } from "socket.io";
import { logger } from "@/shared/logger.shared";
import createApp from "@/app";
import { SocketService } from "@/services/socket.service";

const PORT = process.env.PORT || 8008;

(async () => {
  try {
    // Await the app initialization
    const appInstance = await createApp();

    // Create HTTP server
    const server = http.createServer(appInstance.app);

    // Initialize Socket.io
    const io = new Server(server, {
      cors: {
        origin: (origin, callback) => {
          if (!origin) return callback(null, true);
          if (
            origin.startsWith("http://localhost") ||
            origin.startsWith("http://127.0.0.1") ||
            origin.startsWith("http://192.168")
          ) {
            return callback(null, true);
          }
          return callback(new Error("Not allowed by CORS"), false);
        },
        credentials: true,
        methods: ["GET", "POST"]
      }
    });

    // Initialize Socket Service
    const socketService = new SocketService(io);
    socketService.initialize();

    // Now start the server
    server.listen(PORT as number, "0.0.0.0", () => {
      logger.info(`Server connected successfully on port ${PORT}`);
    });
  } catch (error) {
    logger.error(`Error occurred: ${(error as any).message}`);
    process.exit(1);
  }
})();