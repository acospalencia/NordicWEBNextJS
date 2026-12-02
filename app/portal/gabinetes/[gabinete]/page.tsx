import { notFound, permanentRedirect } from "next/navigation";
import { cabinetPath, getCabinet } from "@/lib/gabinetes";

export default async function LegacyCabinetPage({ params }: PageProps<"/portal/gabinetes/[gabinete]">) {
  const { gabinete } = await params;
  const cabinet = getCabinet(gabinete);
  if (!cabinet) notFound();
  permanentRedirect(cabinetPath(cabinet.id));
}
