import { notFound } from "next/navigation";
import { getCabinet } from "@/lib/gabinetes";
import { AccessForm } from "./access-form";

export default async function CabinetAccessPage({ searchParams }: PageProps<"/gabinetes/acceso">) {
  const { panel, error } = await searchParams;
  const cabinet = typeof panel === "string" ? getCabinet(panel) : undefined;
  if (!cabinet) notFound();

  return (
    <section className="mx-auto w-full max-w-lg px-5 py-[clamp(2.5rem,10vh,6rem)]">
      <div className="rounded-2xl border border-[#2a4661] bg-[#0b1728] p-6 sm:p-8">
        <h1 className="text-2xl font-semibold tracking-tight">Abrir gabinete</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#c1d2e3]">
          Escaneá el QR del gabinete o ingresá el código de acceso.
        </p>
        <AccessForm panel={cabinet.id} invalid={error === "1"} />
      </div>
    </section>
  );
}
