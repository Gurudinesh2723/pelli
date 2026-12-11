/**
 * Merges rows from the API onto the bundled static data.
 *
 * The database stores a subset of each item's fields (snake_case, some left
 * null by the seed), while the pages rely on the full static objects
 * (venueType, startingCost, state, …). Each API row is matched to its static
 * item by id (e.g. venue_id "v1" ↔ id "v1"); non-null API values win, so live
 * data (ratings, prices, availability) still comes from the database without
 * losing fields the database doesn't have.
 */
const camel = (k) => k.replace(/_([a-z])/g, (_, c) => c.toUpperCase());

function rowId(row) {
  if (row.id != null && typeof row.id === 'string') return row.id;
  const key = Object.keys(row).find((k) => k !== 'id' && k.endsWith('_id'));
  return key ? row[key] : row.id;
}

export function mergeApi(apiRows, staticRows = []) {
  if (!Array.isArray(apiRows) || !apiRows.length) return staticRows;
  const byId = new Map(staticRows.map((s) => [String(s.id), s]));
  return apiRows.map((row) => {
    const id = rowId(row);
    const base = byId.get(String(id));
    const fromApi = {};
    for (const [k, v] of Object.entries(row)) {
      if (v === null || v === undefined || k === 'created_at') continue;
      if (k === 'id' || k.endsWith('_id')) continue;
      // Postgres NUMERIC columns arrive as strings ("4.3"); turn them back into numbers.
      fromApi[camel(k)] = typeof v === 'string' && /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : v;
    }
    return base ? { ...base, ...fromApi, id: base.id } : { ...fromApi, id };
  });
}
