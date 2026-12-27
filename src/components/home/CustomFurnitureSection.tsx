"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Whatsapp } from "@/utils/icons/social";
import { CheckBadge } from "@/utils/icons/layout";
import { ArrowNarrowRight } from "@/utils/icons/actions";
import { MapPin, Calendar, Ruler, AlertCircle } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Cuéntanos tu espacio",
    desc: "Compártenos medidas referenciales o una foto del área que deseas amoblar.",
  },
  {
    num: "02",
    title: "Material y acabados",
    desc: "Elige entre MDP estándar o RH tropical y tu tono favorito (Pelikano, Masisa o Edimca).",
  },
  {
    num: "03",
    title: "Fabricación en taller",
    desc: "Corte milimétrico, cantos termoadheridos y control de calidad directo en Quito.",
  },
  {
    num: "04",
    title: "Envío e instalación",
    desc: "Montaje profesional en Quito y Valles, y envíos coordinados a todo Ecuador.",
  },
];

const FURNITURE_OPTIONS = [
  { value: "Cocina integral a medida", label: "Cocina integral a medida" },
  { value: "Clóset o walking clóset", label: "Clóset / walking clóset" },
  { value: "Dormitorio (cama, cómoda, veladores)", label: "Dormitorio (cama / cómoda / veladores)" },
  { value: "Sala (mueble de TV / aparador)", label: "Sala (mueble de TV / aparador)" },
  { value: "Oficina o home office", label: "Oficina / home office" },
  { value: "Puerta o mueble de baño", label: "Puerta o mueble de baño" },
];

const MATERIAL_OPTIONS = [
  { value: "MDP estándar", label: "MDP estándar" },
  { value: "RH tropical (resistente a humedad)", label: "RH tropical" },
  { value: "Combinado (MDP + RH)", label: "Combinado" },
  { value: "Deseo asesoría de material", label: "Asesoría" },
];

const FINISH_OPTIONS = [
  "Maderado cálido (Roble, Carvalo, Cava)",
  "Blanco minimalista",
  "Tonos oscuros (Wengué, Espresso, Ceniza)",
  "Combinación madera + unicolor",
  "Aún por definir",
];

const LOCATION_OPTIONS = [
  "Quito Norte",
  "Quito Centro / Sur",
  "Cumbayá / Tumbaco",
  "Valle de los Chillos",
  "Otra ciudad de Ecuador",
];

const previewProjects = [
  {
    title: "Walking clóset a medida",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899947/closet-4_i77msn.webp",
    tag: "Clósets",
    furnitureValue: "Clóset o walking clóset",
  },
  {
    title: "Cocina moderna en melamina",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1769899061/cocina-13_o7lfle.webp",
    tag: "Cocina",
    furnitureValue: "Cocina integral a medida",
  },
  {
    title: "Estación de trabajo y librero",
    image:
      "https://res.cloudinary.com/dwvruzkll/image/upload/v1788456283/desk1_ka40la.webp",
    tag: "Oficina",
    furnitureValue: "Oficina o home office",
  },
];

const LIMITS = {
  width: { min: 30, max: 600 },
  height: { min: 30, max: 350 },
  depth: { min: 15, max: 150 },
};

const NAME_REGEX = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s'.-]{2,60}$/;

export default function CustomFurnitureSection() {
  const [furnitureType, setFurnitureType] = useState(
    FURNITURE_OPTIONS[0].value,
  );
  const [material, setMaterial] = useState(MATERIAL_OPTIONS[1].value);
  const [finish, setFinish] = useState(FINISH_OPTIONS[0]);
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [depth, setDepth] = useState("");
  const [name, setName] = useState("");
  const [sector, setSector] = useState(LOCATION_OPTIONS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const sanitizeNumber = (val: string) => {
    const cleaned = val.replace(/[^0-9.,]/g, "").replace(",", ".");
    const parts = cleaned.split(".");
    if (parts.length > 2) {
      return `${parts[0]}.${parts.slice(1).join("")}`;
    }
    return cleaned;
  };

  const validateOptionalMeasure = (
    key: "width" | "height" | "depth",
    value: string,
    label: string,
  ): string | null => {
    if (!value.trim()) return null;
    const num = parseFloat(value);
    const { min, max } = LIMITS[key];
    if (Number.isNaN(num) || num < min || num > max) {
      return `${label}: entre ${min} y ${max} cm.`;
    }
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    const wErr = validateOptionalMeasure("width", width, "Ancho");
    if (wErr) newErrors.width = wErr;

    const hErr = validateOptionalMeasure("height", height, "Alto");
    if (hErr) newErrors.height = hErr;

    const dErr = validateOptionalMeasure("depth", depth, "Fondo");
    if (dErr) newErrors.depth = dErr;

    const trimmedName = name.trim();
    if (!trimmedName || !NAME_REGEX.test(trimmedName)) {
      newErrors.name = "Ingresa tu nombre para personalizar la atención.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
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
      "Hola Muebles Maldonado, quiero cotizar un proyecto a medida:",
      "",
      `*Proyecto:* ${furnitureType}`,
      `*Material:* ${material}`,
      `*Acabado / color:* ${finish}`,
      dims ? `*Medidas aproximadas:* ${dims}` : null,
      `*Ubicación:* ${sector}`,
      `*Cliente:* ${trimmedName}`,
      "",
      "¿Me ayudan con asesoría técnica y proforma referencial?",
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.open(
      `https://wa.me/593959504842?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  return (
    <section className="py-12 md:py-20 bg-white dark:bg-[#050505] overflow-hidden">
      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
          <span className="label-premium text-[#634E3A] dark:text-[#D4B896] block mb-2">
            Diseño y fabricación directa en Quito
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-tight">
            Fabricamos tu{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#4A3728] to-[#5D4037] dark:from-[#C4A482] dark:to-[#E0CCA7]">
              proyecto a medida
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 md:mb-14">
          {steps.map((st) => (
            <div
              key={st.num}
              className="p-5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-[#FAF9F7] dark:bg-zinc-900/40 transition-colors hover:border-[#4A3728]/40 dark:hover:border-[#D4B896]/40"
            >
              <span className="text-xl font-semibold text-[#634E3A] dark:text-[#D4B896] block mb-2 font-mono">
                {st.num}
              </span>
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-1">
                {st.title}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {st.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-[#FAF9F7] dark:bg-[#141414] rounded-3xl p-6 sm:p-8 border border-zinc-200/80 dark:border-zinc-800 shadow-xs">
            <div className="mb-6 space-y-1">
              <span className="label-premium text-[#634E3A] dark:text-[#D4B896] block">
                Cotización rápida por WhatsApp
              </span>
              <h3 className="text-xl sm:text-2xl font-medium text-zinc-900 dark:text-white">
                Solicita una proforma referencial
              </h3>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Envía los datos básicos de tu espacio y te asesoramos entre MDP estándar o RH tropical sin compromiso.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="tipo-mueble"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                  >
                    Tipo de proyecto
                  </label>
                  <select
                    id="tipo-mueble"
                    name="tipoMueble"
                    value={furnitureType}
                    onChange={(e) => setFurnitureType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-[#4A3728] dark:focus:border-[#D4B896]"
                  >
                    {FURNITURE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="acabado-color"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                  >
                    Acabado o color
                  </label>
                  <select
                    id="acabado-color"
                    name="acabadoColor"
                    value={finish}
                    onChange={(e) => setFinish(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-[#4A3728] dark:focus:border-[#D4B896]"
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
                  Material preferido
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {MATERIAL_OPTIONS.map((opt) => {
                    const active = material === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setMaterial(opt.value)}
                        className={`px-3 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "border-[#4A3728] bg-[#4A3728]/8 text-[#4A3728] dark:border-[#D4B896] dark:bg-[#D4B896]/15 dark:text-[#D4B896]"
                            : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5">
                    <Ruler
                      className="w-3.5 h-3.5 text-[#634E3A] dark:text-[#D4B896]"
                      aria-hidden="true"
                    />
                    Medidas aproximadas (opcional)
                  </span>
                  <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                    cm
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <input
                      id="medida-ancho"
                      name="ancho"
                      type="text"
                      inputMode="decimal"
                      placeholder="Ancho"
                      aria-label="Ancho aproximado en centímetros"
                      value={width}
                      onChange={(e) => {
                        setWidth(sanitizeNumber(e.target.value));
                        if (errors.width)
                          setErrors((prev) => ({ ...prev, width: "" }));
                      }}
                      className={`w-full px-3 py-2.5 rounded-xl border ${
                        errors.width
                          ? "border-red-500"
                          : "border-zinc-200 dark:border-zinc-700 focus:border-[#4A3728]"
                      } bg-white dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none`}
                    />
                    {errors.width && (
                      <p role="alert" className="text-[11px] text-red-600 mt-1">
                        {errors.width}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      id="medida-alto"
                      name="alto"
                      type="text"
                      inputMode="decimal"
                      placeholder="Alto"
                      aria-label="Alto aproximado en centímetros"
                      value={height}
                      onChange={(e) => {
                        setHeight(sanitizeNumber(e.target.value));
                        if (errors.height)
                          setErrors((prev) => ({ ...prev, height: "" }));
                      }}
                      className={`w-full px-3 py-2.5 rounded-xl border ${
                        errors.height
                          ? "border-red-500"
                          : "border-zinc-200 dark:border-zinc-700 focus:border-[#4A3728]"
                      } bg-white dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none`}
                    />
                    {errors.height && (
                      <p role="alert" className="text-[11px] text-red-600 mt-1">
                        {errors.height}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      id="medida-fondo"
                      name="fondo"
                      type="text"
                      inputMode="decimal"
                      placeholder="Fondo"
                      aria-label="Fondo aproximado en centímetros"
                      value={depth}
                      onChange={(e) => {
                        setDepth(sanitizeNumber(e.target.value));
                        if (errors.depth)
                          setErrors((prev) => ({ ...prev, depth: "" }));
                      }}
                      className={`w-full px-3 py-2.5 rounded-xl border ${
                        errors.depth
                          ? "border-red-500"
                          : "border-zinc-200 dark:border-zinc-700 focus:border-[#4A3728]"
                      } bg-white dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none`}
                    />
                    {errors.depth && (
                      <p role="alert" className="text-[11px] text-red-600 mt-1">
                        {errors.depth}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="cliente-nombre"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                  >
                    Tu nombre *
                  </label>
                  <input
                    id="cliente-nombre"
                    name="nombreCliente"
                    type="text"
                    placeholder="Ej. María Gómez"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name)
                        setErrors((prev) => ({ ...prev, name: "" }));
                    }}
                    className={`w-full px-3.5 py-2.5 rounded-xl border ${
                      errors.name
                        ? "border-red-500"
                        : "border-zinc-200 dark:border-zinc-700 focus:border-[#4A3728]"
                    } bg-white dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none`}
                  />
                  {errors.name && (
                    <p
                      role="alert"
                      className="text-xs text-red-600 dark:text-red-400 mt-1 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cliente-sector"
                    className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                  >
                    Sector o ciudad
                  </label>
                  <select
                    id="cliente-sector"
                    name="sectorCliente"
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-[#4A3728]"
                  >
                    {LOCATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="px-3.5 py-2.5 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200/80 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                <span className="flex items-center gap-1.5 font-medium">
                  <CheckBadge
                    className="w-4 h-4 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  Asesoría técnica sin costo
                </span>
                <span className="font-mono font-semibold text-zinc-800 dark:text-zinc-200">
                  095 950 4842
                </span>
              </div>

              <button
                type="submit"
                aria-label="Enviar solicitud de cotización por WhatsApp"
                className="w-full h-12 rounded-full bg-[#166534] hover:bg-[#14532d] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-sm active:scale-[0.99] cursor-pointer"
              >
                <Whatsapp className="w-5 h-5" aria-hidden="true" />
                <span>Enviar solicitud a WhatsApp</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
              <span className="label-premium text-[#634E3A] dark:text-[#D4B896]">
                Proyectos recientes
              </span>
              <Link
                href="/proyectos"
                aria-label="Ver todos los proyectos entregados"
                className="label-premium text-[#634E3A] dark:text-[#D4B896] hover:underline inline-flex items-center gap-1"
              >
                <span>Ver galería</span>
                <ArrowNarrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-3">
              {previewProjects.map((p) => (
                <button
                  key={p.title}
                  type="button"
                  onClick={() => {
                    setFurnitureType(p.furnitureValue);
                    document
                      .getElementById("tipo-mueble")
                      ?.focus({ preventScroll: false });
                  }}
                  className="w-full text-left flex items-center gap-3.5 p-2.5 rounded-2xl border border-zinc-200/70 dark:border-zinc-800 bg-[#FAF9F7] dark:bg-zinc-900/40 hover:border-[#4A3728]/50 dark:hover:border-[#D4B896]/50 transition-all group cursor-pointer"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-zinc-200 dark:bg-zinc-800">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#634E3A] dark:text-[#D4B896]">
                      {p.tag}
                    </span>
                    <h4 className="text-sm font-medium text-zinc-900 dark:text-white truncate">
                      {p.title}
                    </h4>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 group-hover:text-[#4A3728] dark:group-hover:text-[#D4B896] transition-colors">
                      Seleccionar este tipo →
                    </span>
                  </div>
                </button>
              ))}
            </div>

            <div className="p-5 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 space-y-2">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#4A3728]/10 dark:bg-[#D4B896]/10 text-[#4A3728] dark:text-[#D4B896] flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                    Visita nuestra fábrica con cita previa
                  </h4>
                  <p className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                    <MapPin className="w-3.5 h-3.5 text-[#4A3728] dark:text-[#D4B896] shrink-0" />
                    <span>Sector Condado Alto, norte de Quito</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
