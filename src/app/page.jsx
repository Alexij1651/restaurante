import { Spinner } from "@/components/simpleui";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { Suspense } from "react";

export default function Home() {
  const secciones = [
    {
      href: "/mesas",
      titulo: "Mesas",
      texto: "Consulta y administra las mesas del local.",
      total: <TotalMesas />,
    },
    {
      href: "/camareros",
      titulo: "Camareros",
      texto: "Personal de sala y sus turnos.",
      total: <TotalCamareros />,
    },
    {
      href: "/productos",
      titulo: "Productos",
      texto: "La carta: entrantes, principales, postres y bebidas.",
      total: <TotalProductos />,
    },
  ];

  return (
    <main className="mx-auto max-w-3xl px-6 py-14 font-serif">
      <header className="mb-14 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-amber-700 dark:text-amber-500">
          Panel de gestión
        </p>

        <h1 className="mt-3 text-5xl italic text-stone-800 dark:text-stone-100 md:text-6xl">
          Cassatta
        </h1>

        <div className="mx-auto mt-6 flex w-48 items-center gap-3 text-amber-700 dark:text-amber-500">
          <span className="h-px flex-1 bg-current" />
          <span aria-hidden>&#10084;</span>
          <span className="h-px flex-1 bg-current" />
        </div>
      </header>

      <nav aria-label="Secciones">
        <ul className="divide-y divide-stone-200 border-y border-stone-200 dark:divide-stone-700 dark:border-stone-700">
          {secciones.map(({ href, titulo, texto, total }) => (
            <li key={href}>
              <Link
                href={href}
                className="group block px-2 py-6 transition-colors hover:bg-amber-50 dark:hover:bg-stone-800/60"
              >
                <div className="flex items-baseline gap-3">
                  <h2 className="text-xl font-semibold text-stone-800 transition-colors group-hover:text-amber-700 dark:text-stone-100 dark:group-hover:text-amber-400">
                    {titulo}
                  </h2>

                  {/* Puntos guía, como en una carta */}
                  <span className="flex-1 -translate-y-1 border-b-2 border-dotted border-stone-300 dark:border-stone-600" />

                  <Suspense fallback={<Spinner color="text-slate-500" />}>
                    {total}
                  </Suspense>
                </div>

                <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                  {texto}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}

const TotalCamareros = async () => {
  const camareros = await prisma.camarero.count();
  return (
    <span className="text-xl font-semibold tabular-nums text-amber-700 dark:text-amber-500">
      {camareros}
    </span>
  );
};

const TotalMesas = async () => {
  const mesas = await prisma.mesa.count();
  return (
    <span className="text-xl font-semibold tabular-nums text-amber-700 dark:text-amber-500">
      {mesas}
    </span>
  );
};

const TotalProductos = async () => {
  const productos = await prisma.producto.count();
  return (
    <span className="text-xl font-semibold tabular-nums text-amber-700 dark:text-amber-500">
      {productos}
    </span>
  );
};
