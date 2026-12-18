import type { Transaction } from "@/lib/types";
import { formatBRL, formatDate } from "@/lib/format";

type Props = { transactions: Transaction[] };

export default function TransactionList({ transactions }: Props) {
  if (transactions.length === 0) {
    return (
      <div className="rounded-xl bg-white px-6 py-10 text-center shadow-md">
        <p className="text-slate-400">Nenhuma transação ainda.</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-slate-100 rounded-xl bg-white shadow-md">
      {transactions.map((tx) => {
        const isIncome = tx.kind === "income";
        return (
          <div key={tx.id} className="flex items-center gap-4 px-5 py-4">
            <span className="h-3 w-3 shrink-0 rounded-full bg-blue-500" />
            <div className="min-w-0 flex-1">
              <p className="truncate font-medium text-slate-800">
                {tx.description}
              </p>
              <p className="text-sm text-slate-400">
                {tx.category?.name ?? "—"} · {formatDate(tx.date)}
              </p>
            </div>
            <span
              className={`font-semibold tabular-nums ${
                isIncome ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {isIncome ? "+" : "–"} {formatBRL(Math.abs(Number(tx.amount)))}
            </span>
          </div>
        );
      })}
    </div>
  );
}
