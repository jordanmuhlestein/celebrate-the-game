import { fixtureTables } from "./fixtures";

type FixtureRow = Readonly<Record<string, unknown>>;

// Only the query operations used by the site's read routes are supported.
// Unknown tables, RPC calls and mutations have no network fallback.
export const supabase = {
  from(table: string) {
    if (!Object.hasOwn(fixtureTables, table)) {
      throw new Error("Table unavailable in read-only fixture mode.");
    }
    const rows = fixtureTables[table as keyof typeof fixtureTables];
    return { select: () => new FixtureQuery(rows) };
  },
};

/** Mirror the live client's lazy entrypoint without allowing network access. */
export function getSupabase() {
  return supabase;
}

class FixtureQuery implements PromiseLike<{ data: FixtureRow[]; error: null }> {
  private rows: FixtureRow[];

  constructor(rows: readonly FixtureRow[]) {
    this.rows = [...rows];
  }

  eq(key: string, value: unknown) {
    this.rows = this.rows.filter((row) => row[key] === value);
    return this;
  }

  neq(key: string, value: unknown) {
    this.rows = this.rows.filter((row) => row[key] !== value);
    return this;
  }

  in(key: string, values: readonly unknown[]) {
    const accepted = new Set(values);
    this.rows = this.rows.filter((row) => accepted.has(row[key]));
    return this;
  }

  order(key: string) {
    this.rows.sort((a, b) => {
      const left = a[key];
      const right = b[key];
      if (typeof left === "number" && typeof right === "number") return left - right;
      return String(left ?? "").localeCompare(String(right ?? ""));
    });
    return this;
  }

  single() {
    return this.rows.length === 1
      ? { data: structuredClone(this.rows[0]), error: null }
      : { data: null, error: { message: "Expected one fixture row." } };
  }

  then<T, U = never>(
    resolve?: ((result: { data: FixtureRow[]; error: null }) => T | PromiseLike<T>) | null,
    reject?: ((reason: unknown) => U | PromiseLike<U>) | null,
  ) {
    return Promise.resolve({ data: structuredClone(this.rows), error: null }).then(resolve, reject);
  }
}
