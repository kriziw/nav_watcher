import axios from "axios";
import { AuctionItem, ErrorLog, Setting } from "./types";

const API = axios.create({
  baseURL: process.env.NODE_ENV === "production"
    ? "/"
    : "http://localhost:8000/",
});

export async function getHistory(
  keyword?: string,
  section?: string,
  date_from?: string,
  date_to?: string
): Promise<AuctionItem[]> {
  const params: any = {};
  if (keyword) params.keyword = keyword;
  if (section) params.section = section;
  if (date_from) params.date_from = date_from;
  if (date_to) params.date_to = date_to;
  const { data } = await API.get("/history", { params });
  return data;
}

export async function getErrors(): Promise<ErrorLog[]> {
  const { data } = await API.get("/errors");
  return data;
}

export async function clearErrors() {
  await API.delete("/errors");
}

export async function getSettings(): Promise<Setting[]> {
  const { data } = await API.get("/settings");
  return data;
}

export async function setSetting(key: string, value: string) {
  await API.post("/settings", { key, value });
}