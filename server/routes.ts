import type { Express } from "express";
import type { Server } from "http";
import { Server as SocketIOServer } from "socket.io";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Initialize Socket.io
  const io = new SocketIOServer(httpServer, {
    path: "/socket.io",
    cors: {
      origin: "*",
    },
  });

  io.on("connection", async (socket) => {
    console.log("Client connected");

    // Send last known location to newly connected clients
    const lastLocation = await storage.getLastLocation();
    if (lastLocation) {
      socket.emit("location_update", lastLocation);
    }

    socket.on("update_location", async (data: { lat: number; lng: number }) => {
      // Update storage
      await storage.setLastLocation(data);
      
      // Broadcast to all other clients (customers)
      socket.broadcast.emit("location_update", data);
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected");
    });
  });

  // Basic health check
  app.get(api.health.check.path, (_req, res) => {
    res.json({ status: "ok" });
  });

  return httpServer;
}
