export type Kind = "income" | "expense";

export interface Category {
  id: number;
  name: string;
  kind: Kind;
  color: string;
}

export interface Transaction {
  id: number;
  description: string;
  amount: string;
  kind: Kind;
  date: string;
  category_id: number;
  category: Category;
}

export interface Summary {
  income: string;
  expense: string;
  balance: string;
}
