import { readings, filterReadings } from "../catalog.ts";

type ReadingQuery = {
  status: "pending" | "completed" | undefined;
  search: string | undefined;
  pagination?: { page: number; perPage: number };
};

export function queryReadings({ status, search, pagination }: ReadingQuery) {
  const items = status === undefined ? readings : filterReadings(status);
  const result = search === undefined ? items : items.filter((reading) =>
    reading.title.toLowerCase().includes(search.toLowerCase())
  );

  if (!pagination) return result;

  const { page, perPage } = pagination;
  if (page > Math.ceil(result.length / perPage)) return [];

  const start = (page - 1) * perPage;
  return result.slice(start, start + perPage);
}
