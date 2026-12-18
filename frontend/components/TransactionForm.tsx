"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createTransaction } from "@/lib/api";
import type { Category } from "@/lib/types";

const schema = z.object({
  description: z
    .string()
    .trim()
    .min(1, "Informe a descrição")
    .max(120, "Máximo de 120 caracteres"),
  amount: z
    .string()
    .min(1, "Informe o valor")
    .refine((v) => {
      const n = Number(v.replace(",", "."));
      return !Number.isNaN(n) && n > 0;
    }, "O valor deve ser maior que zero"),
  kind: z.enum(["income", "expense"]),
  date: z.string().min(1, "Informe a data"),
  category_id: z.string().min(1, "Selecione uma categoria"),
});

type FormValues = z.infer<typeof schema>;

type Props = {
  categories: Category[];
};

function today(): string {
  // formato YYYY-MM-DD no fuso local
  return new Date().toLocaleDateString("en-CA");
}

export default function TransactionForm({ categories }: Props) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      description: "",
      amount: "",
      kind: "expense",
      date: today(),
      category_id: "",
    },
  });

  const kind = useWatch({ control, name: "kind" });
  const filteredCategories = categories.filter((c) => c.kind === kind);

  async function onSubmit(data: FormValues) {
    setServerError(null);
    try {
      await createTransaction({
        description: data.description,
        amount: Number(data.amount.replace(",", ".")).toFixed(2),
        kind: data.kind,
        date: data.date,
        category_id: Number(data.category_id),
      });
      router.push("/");
      router.refresh();
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : "Erro ao salvar a transação",
      );
    }
  }

  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      {/* Tipo */}
      <div>
        <span className="mb-2 block text-sm font-medium text-slate-700">
          Tipo
        </span>
        <div className="grid grid-cols-2 gap-3">
          <label
            className={`cursor-pointer rounded-lg border px-4 py-2 text-center text-sm font-medium ${
              kind === "expense"
                ? "border-rose-500 bg-rose-50 text-rose-700"
                : "border-slate-300 text-slate-600"
            }`}
          >
            <input
              type="radio"
              value="expense"
              className="sr-only"
              {...register("kind", {
                onChange: () => setValue("category_id", ""),
              })}
            />
            Despesa
          </label>
          <label
            className={`cursor-pointer rounded-lg border px-4 py-2 text-center text-sm font-medium ${
              kind === "income"
                ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                : "border-slate-300 text-slate-600"
            }`}
          >
            <input
              type="radio"
              value="income"
              className="sr-only"
              {...register("kind", {
                onChange: () => setValue("category_id", ""),
              })}
            />
            Receita
          </label>
        </div>
      </div>

      {/* Descrição */}
      <div>
        <label
          htmlFor="description"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Descrição
        </label>
        <input
          id="description"
          type="text"
          placeholder="Ex.: Supermercado"
          className={inputClass}
          {...register("description")}
        />
        {errors.description && (
          <p className="mt-1 text-sm text-rose-600">
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Valor e Data */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="amount"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Valor (R$)
          </label>
          <input
            id="amount"
            type="text"
            inputMode="decimal"
            placeholder="0,00"
            className={inputClass}
            {...register("amount")}
          />
          {errors.amount && (
            <p className="mt-1 text-sm text-rose-600">
              {errors.amount.message}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="date"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Data
          </label>
          <input
            id="date"
            type="date"
            className={inputClass}
            {...register("date")}
          />
          {errors.date && (
            <p className="mt-1 text-sm text-rose-600">{errors.date.message}</p>
          )}
        </div>
      </div>

      {/* Categoria */}
      <div>
        <label
          htmlFor="category_id"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Categoria
        </label>
        <select
          id="category_id"
          className={inputClass}
          {...register("category_id")}
        >
          <option value="">Selecione...</option>
          {filteredCategories.map((cat) => (
            <option key={cat.id} value={String(cat.id)}>
              {cat.name}
            </option>
          ))}
        </select>
        {filteredCategories.length === 0 && (
          <p className="mt-1 text-sm text-slate-500">
            Nenhuma categoria de {kind === "income" ? "receita" : "despesa"}{" "}
            cadastrada.
          </p>
        )}
        {errors.category_id && (
          <p className="mt-1 text-sm text-rose-600">
            {errors.category_id.message}
          </p>
        )}
      </div>

      {serverError && (
        <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
          {serverError}
        </p>
      )}

      {/* Ações */}
      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {isSubmitting ? "Salvando..." : "Salvar transação"}
        </button>
      </div>
    </form>
  );
}
