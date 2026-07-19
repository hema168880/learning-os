// Unified platform registry - plugin architecture
// New platforms can be added by implementing PlatformConnector and registering here

import type { PlatformConnector, PlatformConfig } from "./types";

class PlatformRegistry {
  private connectors: Map<string, PlatformConnector> = new Map();

  register(connector: PlatformConnector): void {
    this.connectors.set(connector.id, connector);
  }

  get(id: string): PlatformConnector | undefined {
    return this.connectors.get(id);
  }

  getAll(): PlatformConnector[] {
    return Array.from(this.connectors.values());
  }

  getEnabled(): PlatformConnector[] {
    return this.getAll().filter(c => c.enabled);
  }

  getConfigs(): PlatformConfig[] {
    return this.getAll().map(c => ({
      name: c.name,
      id: c.id,
      enabled: c.enabled,
      requiresAuth: false,
      description: `${c.name} video import`,
    }));
  }

  findByUrl(url: string): PlatformConnector | undefined {
    return this.getEnabled().find(c => c.validateUrl(url));
  }
}

export const platformRegistry = new PlatformRegistry();
