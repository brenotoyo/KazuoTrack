import type { Category, Summary, Transaction } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    cache: "no-store",
    ...options,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body?.detail ?? `Erro ${response.status}`);
  }

  return response.json() as Promise<T>;
}

export const getSummary = () => request<Summary>("/transactions/summary");
export const getTransactions = () => request<Transaction[]>("/transactions");
export const getCategories = () => request<Category[]>("/categories");

export const createTransaction = (data: {
  description: string;
  amount: string;
  kind: "income" | "expense";
  date: string;
  category_id: number;
}) =>
  request<Transaction>("/transactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
