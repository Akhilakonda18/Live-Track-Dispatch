import { type LocationUpdate } from "@shared/schema";

export interface IStorage {
  // For this MVP, we might just keep the last location in memory
  // but let's implement the interface structure.
  getLastLocation(): Promise<LocationUpdate | undefined>;
  setLastLocation(location: LocationUpdate): Promise<void>;
}

export class MemStorage implements IStorage {
  private lastLocation: LocationUpdate | undefined;

  constructor() {
    this.lastLocation = undefined;
  }

  async getLastLocation(): Promise<LocationUpdate | undefined> {
    return this.lastLocation;
  }

  async setLastLocation(location: LocationUpdate): Promise<void> {
    this.lastLocation = location;
  }
}

export const storage = new MemStorage();
