import { type LocationUpdate } from "@shared/schema";

export interface IStorage {
  getLocationByTrackingId(trackingId: string): Promise<LocationUpdate | undefined>;
  setLocation(location: LocationUpdate): Promise<void>;
  getAllTrackedVehicles(): Promise<LocationUpdate[]>;
}

export class MemStorage implements IStorage {
  private vehicles: Map<string, LocationUpdate> = new Map();

  constructor() {
    // Pre-populate with demo vehicles for simulation
    this.vehicles.set("ORDER123", {
      trackingId: "ORDER123",
      lat: 40.7577,
      lng: -73.9855,
      driverName: "John Smith"
    });
    this.vehicles.set("ORDER456", {
      trackingId: "ORDER456",
      lat: 40.7580,
      lng: -73.9860,
      driverName: "Sarah Johnson"
    });
    this.vehicles.set("ORDER789", {
      trackingId: "ORDER789",
      lat: 40.7575,
      lng: -73.9850,
      driverName: "Mike Davis"
    });
  }

  async getLocationByTrackingId(trackingId: string): Promise<LocationUpdate | undefined> {
    return this.vehicles.get(trackingId);
  }

  async setLocation(location: LocationUpdate): Promise<void> {
    this.vehicles.set(location.trackingId, location);
  }

  async getAllTrackedVehicles(): Promise<LocationUpdate[]> {
    return Array.from(this.vehicles.values());
  }
}

export const storage = new MemStorage();
