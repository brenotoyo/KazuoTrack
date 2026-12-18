import Link from "next/link";
import { getSummary, getTransactions } from "@/lib/api";
import SummaryCards from "@/components/SumaryCards";
import TransactionList from "@/components/TransactionList";

export default async function Home() {
  const [summary, transactions] = await Promise.all([
    getSummary(),
    getTransactions(),
  ]);

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">KazuoTrack</h1>
          <p className="text-sm text-cyan-200/80">
            Visão geral das suas finanças
          </p>
        </div>
        <Link
          href="/transactions/new"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
        >
          + Nova transação
        </Link>
      </header>

      <SummaryCards summary={summary} />

      <section className="mt-8">
        <h2 className="mb-4 text-lg font-semibold text-white">
          Últimas movimentações
        </h2>
        <TransactionList transactions={transactions} />
      </section>
    </main>
  );
}
