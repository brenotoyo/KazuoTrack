import Link from "next/link";
import { getCategories } from "@/lib/api";
import TransactionForm from "@/components/TransactionForm";

export default async function NewTransactionPage() {
  const categories = await getCategories();

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <header className="mb-6">
        <Link
          href="/"
          className="mb-4 inline-flex items-center gap-1 text-sm text-cyan-200/80 hover:text-white transition-colors"
        >
          ← Voltar ao dashboard
        </Link>
        <h1 className="text-2xl font-bold text-white">Nova transação</h1>
      </header>

      <TransactionForm categories={categories} />
    </main>
  );
}
