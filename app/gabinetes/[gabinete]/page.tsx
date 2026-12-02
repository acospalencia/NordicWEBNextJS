import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { CabinetMap } from "@/components/gabinetes/cabinet-map";
import { cabinetLinks, getCabinet } from "@/lib/gabinetes";
import { cabinetAccessPath, cabinetSessionCookie, hasCabinetSession } from "@/lib/gabinetes-acceso";

export const dynamic = "force-dynamic";

export default async function CabinetPage({ params }: PageProps<"/gabinetes/[gabinete]">) {
  const { gabinete } = await params;
  const cabinet = getCabinet(gabinete);
  if (!cabinet) notFound();

  const session = (await cookies()).get(cabinetSessionCookie)?.value;
  if (!hasCabinetSession(session)) redirect(cabinetAccessPath(cabinet.id));

  return <CabinetMap cabinet={cabinet} links={cabinetLinks()} />;
}
