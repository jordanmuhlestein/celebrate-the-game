import "server-only";

/**
 * The public pledge count is deliberately inaccessible in fixture builds.
 * This file replaces the production adapter at the module-resolution boundary.
 */
export function productionPledgeCountEnabled(): boolean { return false; }

export function productionPledgeCountHostAllowed(_protocol: string, _host: string | null): boolean {
  return false;
}

export function productionPledgeCountDb(): {rpc: (name: string) => Promise<{data: unknown; error: unknown}>} {
  throw new Error("Fixture builds cannot reach the production pledge service");
}
