import express, { type Request, type Response } from "express";
import { readings, pendingCount } from "./catalog.ts";
import { queryReadings } from "./services/readings.ts";

export const app = express();

app.get("/", (_request: Request, response: Response) => {
  response.json({
    name: "Reading Catalog",
    endpoints: ["/readings", "/readings/count"],
  });
});

app.get("/readings", (request: Request, response: Response) => {
  const { status } = request.query;

  if (status !== undefined && status !== "pending" && status !== "completed") {
    return response.status(400).json({ error: "Invalid status" });
  }

  const { search } = request.query;

  if (search !== undefined && typeof search !== "string") {
    return response.status(400).json({ error: "Invalid search" });
  }

  const { page, perPage } = request.query;

  if (page === undefined && perPage === undefined) {
    return response.json(queryReadings({ status, search }));
  }

  if (typeof page !== "string" || typeof perPage !== "string" ||
      !/^[1-9]\d*$/.test(page) || !/^[1-9]\d*$/.test(perPage)) {
    return response.status(400).json({ error: "Invalid pagination" });
  }

  const pageNumber = Number(page);
  const pageSize = Number(perPage);

  if (!Number.isSafeInteger(pageNumber) || !Number.isSafeInteger(pageSize)) {
    return response.status(400).json({ error: "Invalid pagination" });
  }

  return response.json(queryReadings({
    status,
    search,
    pagination: { page: pageNumber, perPage: pageSize },
  }));
});

app.get("/readings/count", (_request: Request, response: Response) => {
  response.json({
    total: readings.length,
    pending: pendingCount,
    completed: readings.length - pendingCount,
    completionPercentage: readings.length === 0
      ? 0
      : ((readings.length - pendingCount) / readings.length) * 100,
  });
});
