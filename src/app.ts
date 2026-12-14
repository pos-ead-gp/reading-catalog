import express, { type Request, type Response } from "express";
import { readings, pendingCount, filterReadings } from "./catalog.ts";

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

  const items = status === undefined ? readings : filterReadings(status);

  return response.json(items);
});

app.get("/readings/count", (_request: Request, response: Response) => {
  response.json({
    total: readings.length,
    pending: pendingCount,
  });
});
