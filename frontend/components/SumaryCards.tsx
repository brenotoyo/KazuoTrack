import { Banknote, Database, Wallet } from "lucide-react";
import type { Summary } from "@/lib/types";
import { formatBRL } from "@/lib/format";

type Props = { summary: Summary };

export default function SummaryCards({ summary }: Props) {
  const balance = Number(summary.balance);
  const income = Number(summary.income);
  const expense = Number(summary.expense);

  return (
    <div className="grid grid-cols-3 gap-4">
      {/* Receitas */}
      <div className="rounded-xl bg-white p-4 shadow-md">
        <div className="flex items-start justify-between">
          <span className="text-sm text-slate-500">Receitas</span>
          <Banknote className="h-5 w-5 text-emerald-500" />
        </div>
        <p className="mt-3 text-xl font-bold text-emerald-600">
          {formatBRL(income)}
        </p>
      </div>

      {/* Despesas */}
      <div className="rounded-xl bg-white p-4 shadow-md">
        <div className="flex items-start justify-between">
          <span className="text-sm text-slate-500">Despesas</span>
          <Database className="h-5 w-5 text-rose-500" />
        </div>
        <p className="mt-3 text-xl font-bold text-rose-600">
          {formatBRL(expense)}
        </p>
      </div>

      {/* Saldo */}
      <div className="rounded-xl bg-white p-4 shadow-md">
        <div className="flex items-start justify-between">
          <span className="text-sm text-slate-500">Saldo</span>
          <Wallet className="h-5 w-5 text-amber-900" />
        </div>
        <p
          className={`mt-3 text-xl font-bold ${
            balance >= 0 ? "text-emerald-600" : "text-rose-600"
          }`}
        >
          {balance < 0 ? "-" : ""}
          {formatBRL(Math.abs(balance))}
        </p>
      </div>
    </div>
  );
}
