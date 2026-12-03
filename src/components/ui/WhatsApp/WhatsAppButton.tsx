
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { XMark } from "@/utils/icons/actions";
import { Whatsapp } from "@/utils/icons/social";
import { LuCheckCheck } from "react-icons/lu";

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);

  const phoneNumber = "593959504842";
  const message =
    "Hola Muebles Maldonado, me gustaría recibir asesoría para cotizar un mueble fabricado a medida";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3"
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Ventana de atención */}
      {isOpen && (
        <div
          className="relative w-[320px] max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-2xl border border-zinc-200/80 dark:border-zinc-700/70 bg-white dark:bg-[#1e2733] shadow-xl shadow-black/15 dark:shadow-black/40 animate-in fade-in zoom-in-95 slide-in-from-bottom-2 duration-300 origin-bottom-right"
        >
          {/* Encabezado */}
          <div className="bg-[#202522] px-4 py-3.5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative shrink-0">
                  <div className="w-11 h-11 rounded-full overflow-hidden bg-white border border-white/20 p-0.5">
                    <Image
                      src="/assets/images/logoA.webp"
                      alt="Muebles Maldonado"
                      width={44}
                      height={44}
                      className="w-full h-full object-contain rounded-full"
                    />
                  </div>

                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#25D366] border-2 border-[#202522]" />
                </div>

                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white leading-tight truncate">
                    Muebles Maldonado
                  </p>
                  <div className="flex items-center gap-1.5 mt-1">
                  
                    <p className="text-[11px] text-[#25D366] font-medium">
                      En línea
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="shrink-0 p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                aria-label="Cerrar notificación de WhatsApp"
              >
                <XMark className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Mensaje */}
          <div className="bg-[#ECE5DD] dark:bg-[#0d1117] px-3.5 py-4">
            <div className="bg-white dark:bg-[#1e2733] rounded-xl rounded-tl-sm px-3.5 py-3 shadow-sm max-w-[96%]">
              <p className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-100 leading-[1.5]">
                Bienvenido a{" "}
                <span className="font-semibold">
                  Muebles Maldonado
                </span>
              </p>

              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-[1.5] mt-1.5">
                ¿En qué espacio podemos ayudarte?
              </p>

              <div className="flex items-center justify-end gap-1 mt-2">
                <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
                  ahora
                </span>
                <LuCheckCheck
                  className="w-3.5 h-3.5 text-sky-500"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* Acción */}
          <div className="bg-white dark:bg-[#1e2733] px-3.5 pt-3 pb-3.5 border-t border-zinc-100 dark:border-zinc-700/60">
            <Link
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Iniciar conversación por WhatsApp"
              className="flex items-center justify-center gap-2.5 w-full bg-[#16834B] hover:bg-[#126B3D] active:scale-[0.98] text-white text-xs sm:text-sm font-semibold py-3 rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
            >
              <Whatsapp className="w-[17px] h-[17px]" aria-hidden="true" />
              Iniciar conversación
            </Link>
          </div>
        </div>
      )}

      {/* Botón flotante */}
      <Link
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg shadow-[#25D366]/30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400"
        aria-label="Contactar a Muebles Maldonado por WhatsApp"
        onMouseEnter={() => setIsOpen(true)}
      >
        <Whatsapp className="w-6 h-6" aria-hidden="true" />

        <span
          className="absolute inset-0 rounded-full border border-[#25D366] animate-ping opacity-20 pointer-events-none"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}
