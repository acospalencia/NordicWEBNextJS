"use client";

import { useEffect, useRef } from "react";

export function AccessForm({ panel, invalid }: { panel: string; invalid: boolean }) {
  const codeField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const input = codeField.current;
    if (!input?.form) return;

    const fragment = new URLSearchParams(window.location.hash.slice(1));
    const code = fragment.get("codigo");
    if (code === null) return;

    window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    input.value = code;
    input.form.requestSubmit();
    input.value = "";
  }, [panel]);

  return (
    <form action="/gabinetes/acceso/verificar" method="post" className="mt-6">
      <input type="hidden" name="panel" value={panel} />
      <label htmlFor="cabinet-code" className="block text-sm font-medium">
        Código de acceso
      </label>
      <input
        ref={codeField}
        id="cabinet-code"
        name="codigo"
        type="password"
        autoComplete="off"
        spellCheck={false}
        required
        maxLength={43}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid ? "cabinet-code-error" : undefined}
        className="mt-2 w-full rounded-lg border border-[#395875] bg-[#07111f] px-3 py-2.5 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8dc6ff]"
      />
      {invalid && (
        <p id="cabinet-code-error" role="alert" className="mt-2 text-sm text-[#ffc0b9]">
          No se pudo validar el código. Volvé a escanear el QR del gabinete.
        </p>
      )}
      <button
        type="submit"
        className="mt-5 w-full rounded-lg bg-[#8dc6ff] px-4 py-2.5 text-sm font-semibold text-[#07111f] hover:bg-[#b4daff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8dc6ff]"
      >
        Abrir gabinete
      </button>
    </form>
  );
}
