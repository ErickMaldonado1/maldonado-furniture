"use client";

import { useState } from "react";
import { Whatsapp } from "@/utils/icons/social";
import { AlertCircle, CheckCircle2, Ruler, MapPin } from "lucide-react";
import type { ShopCategorySlug } from "@/utils/categories";

interface CategoryInquiryFormProps {
  categorySlug: ShopCategorySlug;
}

const ROOM_CONFIG: Record<
  ShopCategorySlug,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    itemLabel: string;
    items: string[];
    placeholderNotes: string;
    defaultHint: string;
  }
> = {
  dormitorio: {
    eyebrow: "Asesoría para dormitorio",
    title: "¿Necesitas una cama, cómoda o velador a medida?",
    subtitle:
      "Si buscas una medida especial, otro color de melamina o combinar varias piezas del catálogo, cuéntanos y te asesoramos directamente desde nuestra fábrica en Quito.",
    itemLabel: "Pieza de dormitorio",
    items: [
      "Cama lineal a medida",
      "Cama juvenil o litera",
      "Cómoda / cajonera",
      "Veladores a juego",
      "Dormitorio completo",
    ],
    placeholderNotes:
      "Ej. cama de 2 plazas y media en color Rovere con 2 veladores a juego.",
    defaultHint:
      "También fabricamos clósets y walking closets en MDP estándar y RH tropical.",
  },
  sala: {
    eyebrow: "Asesoría para sala",
    title: "¿Buscas un mueble de TV o aparador a tu medida?",
    subtitle:
      "Adaptamos el ancho, alto, distribución y tono de cualquier mueble de sala al espacio real de tu departamento o casa en Quito y Ecuador.",
    itemLabel: "Pieza de sala",
    items: [
      "Mueble o panel de TV",
      "Aparador o credenza",
      "Mesa de centro",
      "Recibidor / consola",
      "Conjunto completo de sala",
    ],
    placeholderNotes:
      "Ej. mueble de TV flotante de 200 cm para televisor de 65\" en tono Cartagena.",
    defaultHint:
      "Ajustamos pasacables, nichos para decodificadores y acabados Pelikano, Masisa o Edimca.",
  },
  oficina: {
    eyebrow: "Asesoría para oficina y home office",
    title: "¿Equipas tu estudio en casa o espacio de trabajo?",
    subtitle:
      "Fabricamos escritorios en L, estaciones múltiples, libreros y archivadores con las dimensiones y acabados que necesita tu equipo u oficina.",
    itemLabel: "Pieza de oficina",
    items: [
      "Escritorio lineal a medida",
      "Escritorio en L o estación",
      "Librero / estantería",
      "Archivador",
      "Oficina o estudio completo",
    ],
    placeholderNotes:
      "Ej. escritorio de 160 × 60 cm con archivador lateral en Blanco y Carvalo.",
    defaultHint:
      "Opciones de fabricación individual para home office y proyectos corporativos en Ecuador.",
  },
};

const FINISH_OPTIONS = [
  "Maderado cálido (Roble, Carvalo, Cava)",
  "Blanco minimalista",
  "Tonos oscuros (Wengué, Espresso, Ceniza)",
  "Combinación madera + unicolor",
  "Deseo ver muestrario de colores",
];

const MATERIAL_OPTIONS = [
  "MDP estándar",
  "RH tropical",
  "Combinación / Asesoría",
];

const LOCATION_OPTIONS = [
  "Quito Norte",
  "Quito Centro / Sur",
  "Cumbayá / Tumbaco",
  "Valle de los Chillos",
  "Otra ciudad de Ecuador",
];

export function CategoryInquiryForm({
  categorySlug,
}: CategoryInquiryFormProps) {
  const cfg = ROOM_CONFIG[categorySlug];

  const [itemType, setItemType] = useState(cfg.items[0]);
  const [material, setMaterial] = useState(MATERIAL_OPTIONS[0]);
  const [finish, setFinish] = useState(FINISH_OPTIONS[0]);
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [depth, setDepth] = useState("");
  const [name, setName] = useState("");
  const [location, setLocation] = useState(LOCATION_OPTIONS[0]);
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const sanitize = (v: string) =>
    v.replace(/[^0-9.,]/g, "").replace(",", ".");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Ingresa tu nombre.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const dims = [
      width.trim() ? `Ancho: ${width.trim()} cm` : null,
      height.trim() ? `Alto: ${height.trim()} cm` : null,
      depth.trim() ? `Fondo: ${depth.trim()} cm` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    const message = [
      `Hola Muebles Maldonado, quiero consultar un mueble de ${categorySlug.toUpperCase()} a medida:`,
      "",
      `*Nombre:* ${name.trim()}`,
      `*Ubicación:* ${location}`,
      `*Pieza:* ${itemType}`,
      `*Material:* ${material}`,
      `*Acabado:* ${finish}`,
      dims ? `*Medidas referenciales:* ${dims}` : null,
      notes.trim() ? `*Detalles:* ${notes.trim()}` : null,
      "",
      "¿Me ayudan con opciones de color, plazo y precio?",
    ]
      .filter((line) => line !== null)
      .join("\n");

    setSent(true);
    window.open(
      `https://wa.me/593959504842?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  return (
    <section
      id="asesoria-categoria"
      className="py-12 md:py-16 bg-[#FAF9F7] dark:bg-[#080808] border-t border-zinc-200/70 dark:border-zinc-900"
    >
      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#4A3728] dark:text-[#D4B896]">
                {cfg.eyebrow}
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-medium text-zinc-900 dark:text-white leading-tight">
                {cfg.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {cfg.subtitle}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 space-y-3 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              <p className="font-medium text-zinc-900 dark:text-white">
                {cfg.defaultHint}
              </p>
              <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <MapPin className="w-4 h-4 text-[#4A3728] dark:text-[#D4B896] shrink-0" />
                <span>
                  Quito Norte (Sector Condado Alto) · Envíos e instalación en Quito, Valles y todo Ecuador.
                </span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white dark:bg-[#111111] border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`room-item-${categorySlug}`}
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  {cfg.itemLabel}
                </label>
                <select
                  id={`room-item-${categorySlug}`}
                  value={itemType}
                  onChange={(e) => setItemType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
                >
                  {cfg.items.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`room-finish-${categorySlug}`}
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  Color / acabado
                </label>
                <select
                  id={`room-finish-${categorySlug}`}
                  value={finish}
                  onChange={(e) => setFinish(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
                >
                  {FINISH_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2">
                Material
              </span>
              <div className="grid grid-cols-3 gap-2">
                {MATERIAL_OPTIONS.map((opt) => {
                  const active = material === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMaterial(opt)}
                      className={`px-2.5 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "border-[#4A3728] bg-[#4A3728]/8 text-[#4A3728] dark:border-[#D4B896] dark:bg-[#D4B896]/15 dark:text-[#D4B896]"
                          : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                  <Ruler className="w-3.5 h-3.5 text-[#4A3728] dark:text-[#D4B896]" />
                  Medidas aproximadas (opcional)
                </span>
                <span className="text-[11px] text-zinc-400">cm</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                <input
                  type="text"
                  inputMode="decimal"
                  value={width}
                  onChange={(e) => setWidth(sanitize(e.target.value))}
                  placeholder="Ancho"
                  aria-label="Ancho en centímetros"
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
                />
                <input
                  type="text"
                  inputMode="decimal"
                  value={height}
                  onChange={(e) => setHeight(sanitize(e.target.value))}
                  placeholder="Alto"
                  aria-label="Alto en centímetros"
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
                />
                <input
                  type="text"
                  inputMode="decimal"
                  value={depth}
                  onChange={(e) => setDepth(sanitize(e.target.value))}
                  placeholder="Fondo"
                  aria-label="Fondo en centímetros"
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`room-name-${categorySlug}`}
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  Tu nombre *
                </label>
                <input
                  id={`room-name-${categorySlug}`}
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name)
                      setErrors((prev) => ({ ...prev, name: "" }));
                  }}
                  placeholder="Nombre y apellido"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-zinc-50/70 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none ${
                    errors.name
                      ? "border-red-500"
                      : "border-zinc-200 dark:border-zinc-700 focus:border-[#4A3728]"
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`room-loc-${categorySlug}`}
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  Sector o ciudad
                </label>
                <select
                  id={`room-loc-${categorySlug}`}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
                >
                  {LOCATION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor={`room-notes-${categorySlug}`}
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
              >
                Detalles (opcional)
              </label>
              <textarea
                id={`room-notes-${categorySlug}`}
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={cfg.placeholderNotes}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none resize-none"
              />
            </div>

            {sent && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>
                  Consulta lista en WhatsApp. Puedes adjuntar fotos de tu espacio directamente en el chat.
                </span>
              </div>
            )}

            <button
              type="submit"
              className="w-full h-12 rounded-full bg-[#166534] hover:bg-[#14532d] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm active:scale-[0.99] cursor-pointer"
            >
              <Whatsapp className="w-5 h-5" aria-hidden="true" />
              <span>Consultar por WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
