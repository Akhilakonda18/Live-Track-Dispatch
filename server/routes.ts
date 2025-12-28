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

    // Handle tracking ID subscription
    socket.on("subscribe_to_tracking", async (trackingId: string) => {
      console.log(`Client subscribed to tracking: ${trackingId}`);
      
      // Join a room for this tracking ID
      socket.join(`tracking:${trackingId}`);
      
      // Send current location if available
      const location = await storage.getLocationByTrackingId(trackingId);
      if (location) {
        socket.emit("location_update", location);
      }
    });

    socket.on("unsubscribe_from_tracking", (trackingId: string) => {
      console.log(`Client unsubscribed from tracking: ${trackingId}`);
      socket.leave(`tracking:${trackingId}`);
    });

    socket.on("get_all_vehicles", async () => {
      const vehicles = await storage.getAllTrackedVehicles();
      socket.emit("all_vehicles", vehicles);
    });

    socket.on("update_location", async (data: { trackingId: string; lat: number; lng: number; driverName?: string }) => {
      // Update storage
      await storage.setLocation(data);
      
      // Broadcast to all clients watching this tracking ID
      io.to(`tracking:${data.trackingId}`).emit("location_update", data);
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
