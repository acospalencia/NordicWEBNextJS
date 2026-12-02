import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Gabinetes de control de acceso — Nordictech",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function CabinetLayout({ children }: LayoutProps<"/gabinetes">) {
  return (
    <div className="min-h-dvh bg-[#07111f] text-[#f5f7fa]">
      <header className="border-b border-white/10 bg-[#0b1120]">
        <div className="mx-auto flex min-h-16 max-w-[75rem] items-center px-[clamp(1.15rem,4vw,3rem)]">
          <Image src="/Logo-wordmark.webp" alt="Nordictech" width={1563} height={248} className="h-auto w-40" />
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
