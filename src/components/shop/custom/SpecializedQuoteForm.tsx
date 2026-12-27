"use client";

import { useState } from "react";
import { Whatsapp } from "@/utils/icons/social";
import { AlertCircle, CheckCircle2, Ruler, MapPin, Layers } from "lucide-react";
import type { CustomServiceSlug } from "@/utils/categories";

interface SpecializedQuoteFormProps {
  serviceSlug: CustomServiceSlug;
}

const COCINA_LAYOUTS = [
  "Cocina lineal (una pared)",
  "Cocina en L",
  "Cocina en U",
  "Cocina con isla o península",
  "Remodelación / solo módulos",
];

const CLOSET_TYPES = [
  "Clóset empotrado (puertas corredizas)",
  "Clóset empotrado (puertas batientes)",
  "Walking clóset abierto",
  "Clóset con espejo o iluminación LED",
  "Módulo / cajonera interior a medida",
];

const MATERIAL_OPTIONS = [
  {
    value: "RH tropical (resistente a la humedad)",
    label: "RH Tropical",
    hint: "Máxima resistencia a humedad y vapor",
  },
  {
    value: "MDP estándar",
    label: "MDP Estándar",
    hint: "Excelente calidad y mejor precio",
  },
  {
    value: "Combinación MDP estándar + RH tropical",
    label: "Combinado",
    hint: "RH en zonas húmedas + MDP en secas",
  },
  {
    value: "Deseo asesoría para elegir material",
    label: "Asesoría",
    hint: "Te ayudamos según tu espacio",
  },
];

const COCINA_EXTRAS = [
  "Muebles altos y bajos completos",
  "Alacena / despensa vertical",
  "Espacio para horno / microondas",
  "Isla o barra desayunador",
  "Mueble de baño RH adicional",
];

const CLOSET_EXTRAS = [
  "Cajoneras con rieles cierre lento",
  "Zapatera / organizador inferior",
  "Espejo en puerta o lateral",
  "Iluminación LED integrada",
  "Puertas de paso adicionales",
];

const ECUADOR_CITIES = [
  "Quito Norte",
  "Quito Centro / Sur",
  "Cumbayá / Tumbaco",
  "Valle de los Chillos",
  "Calderón / Pomasqui",
  "Otra ciudad de Ecuador",
];

export function SpecializedQuoteForm({
  serviceSlug,
}: SpecializedQuoteFormProps) {
  const isCocina = serviceSlug === "cocina";

  const [layoutType, setLayoutType] = useState(
    isCocina ? COCINA_LAYOUTS[1] : CLOSET_TYPES[0],
  );
  const [material, setMaterial] = useState(
    isCocina ? MATERIAL_OPTIONS[0].value : MATERIAL_OPTIONS[1].value,
  );
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [depth, setDepth] = useState("");
  const [finish, setFinish] = useState("Maderado cálido (Roble, Carvalo, Cava)");
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Quito Norte");
  const [otherCity, setOtherCity] = useState("");
  const [timeline, setTimeline] = useState("En 1 a 2 meses");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const extrasList = isCocina ? COCINA_EXTRAS : CLOSET_EXTRAS;
  const layoutOptions = isCocina ? COCINA_LAYOUTS : CLOSET_TYPES;

  const toggleExtra = (item: string) => {
    setSelectedExtras((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item],
    );
  };

  const sanitizeMeasure = (value: string) => {
    const clean = value.replace(/[^0-9.,]/g, "").replace(",", ".");
    const parts = clean.split(".");
    if (parts.length > 2) return `${parts[0]}.${parts.slice(1).join("")}`;
    return clean;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Ingresa tu nombre para personalizar la cotización.";
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 7) {
      nextErrors.phone = "Ingresa un número de WhatsApp válido.";
    }
    if (!width.trim()) {
      nextErrors.width = isCocina
        ? "Indica el largo aproximado en cm o m."
        : "Indica el ancho aproximado en cm.";
    }
    if (city === "Otra ciudad de Ecuador" && !otherCity.trim()) {
      nextErrors.otherCity = "Especifica tu ciudad o cantón.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const finalLocation =
      city === "Otra ciudad de Ecuador" ? otherCity.trim() : city;

    const dimensionsText = [
      `${isCocina ? "Largo/Ancho" : "Ancho"}: ${width.trim()} cm`,
      height.trim() ? `Alto: ${height.trim()} cm` : null,
      depth.trim() ? `Fondo: ${depth.trim()} cm` : null,
    ]
      .filter(Boolean)
      .join(" | ");

    const message = [
      `Hola Muebles Maldonado, quiero cotizar un proyecto de ${isCocina ? "COCINA A MEDIDA" : "CLÓSET / VESTIDOR A MEDIDA"}:`,
      "",
      `*Cliente:* ${name.trim()}`,
      `*WhatsApp:* ${phone.trim()}`,
      `*Ubicación:* ${finalLocation} (Ecuador)`,
      `*Tipo / Diseño:* ${layoutType}`,
      `*Material preferido:* ${material}`,
      `*Medidas referenciales:* ${dimensionsText}`,
      `*Acabado / Color:* ${finish}`,
      `*Plazo estimado:* ${timeline}`,
      selectedExtras.length > 0
        ? `*Extras solicitados:* ${selectedExtras.join(", ")}`
        : null,
      notes.trim() ? `*Detalles adicionales:* ${notes.trim()}` : null,
      "",
      "¿Me pueden ayudar con asesoría técnica y proforma referencial?",
    ]
      .filter((line) => line !== null)
      .join("\n");

    setSubmitted(true);
    window.open(
      `https://wa.me/593959504842?text=${encodeURIComponent(message)}`,
      "_blank",
    );
  };

  return (
    <section
      id="cotizar-proyecto"
      className="py-12 md:py-20 bg-[#FAF9F7] dark:bg-[#080808] border-t border-zinc-200/70 dark:border-zinc-900 scroll-mt-24"
    >
      <div className="max-w-360 mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#4A3728] dark:text-[#D4B896]">
                {isCocina
                  ? "Cotizador especializado de cocinas"
                  : "Cotizador especializado de clósets"}
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl lg:text-4xl font-medium text-zinc-900 dark:text-white leading-tight">
                {isCocina
                  ? "Cotiza tu cocina integral en MDP estándar o RH tropical"
                  : "Cotiza tu clóset o walking clóset a medida"}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {isCocina
                  ? "Indícanos la distribución, tus medidas aproximadas y el material deseado. Nuestro equipo técnico en Quito te prepara una proforma clara y sin compromiso."
                  : "Cuéntanos el tipo de puertas, medidas aproximadas y el material (MDP estándar o RH tropical). Recibe asesoría directa de fábrica por WhatsApp."}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800 space-y-3.5">
              <div className="flex items-start gap-3">
                <Layers className="w-5 h-5 text-[#4A3728] dark:text-[#D4B896] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                    ¿Por qué elegir bien entre MDP estándar y RH tropical?
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                    {isCocina
                      ? "Combinar RH tropical en módulos bajos y fregadero con MDP estándar en alacenas altas te permite proteger la inversión sin gastar de más."
                      : "El MDP estándar es ideal para dormitorios secos; el RH tropical ofrece protección extra si el clóset colinda con baños o en ciudades húmedas."}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                <MapPin className="w-5 h-5 text-[#4A3728] dark:text-[#D4B896] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                    Cobertura en Quito y todo Ecuador
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                    Medición e instalación directa en Quito, Cumbayá, Tumbaco y Valle de los Chillos. Envíos embalados y asesoría para provincias.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-xs text-zinc-500 dark:text-zinc-400 space-y-1.5">
              <p className="font-medium text-zinc-700 dark:text-zinc-300">
                ¿Ya tienes un plano, foto o render?
              </p>
              <p>
                Al enviarse el formulario se abrirá WhatsApp directo con tu resumen para que puedas adjuntar fotos o planos de tu espacio.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white dark:bg-[#111111] border border-zinc-200/90 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`spec-layout-${serviceSlug}`}
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  {isCocina ? "Distribución de cocina" : "Tipo de clóset"}
                </label>
                <select
                  id={`spec-layout-${serviceSlug}`}
                  value={layoutType}
                  onChange={(e) => setLayoutType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
                >
                  {layoutOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`spec-finish-${serviceSlug}`}
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  Acabado / estilo deseado
                </label>
                <select
                  id={`spec-finish-${serviceSlug}`}
                  value={finish}
                  onChange={(e) => setFinish(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
                >
                  <option value="Maderado cálido (Roble, Carvalo, Cava)">
                    Maderado cálido
                  </option>
                  <option value="Blanco minimalista mate o brillante">
                    Blanco minimalista
                  </option>
                  <option value="Tonos oscuros (Wengué, Espresso, Ceniza)">
                    Tonos oscuros / modernos
                  </option>
                  <option value="Combinación madera + unicolor">
                    Combinación madera + unicolor
                  </option>
                </select>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2">
                Material preferido
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {MATERIAL_OPTIONS.map((opt) => {
                  const active = material === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMaterial(opt.value)}
                      className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? "border-[#4A3728] bg-[#4A3728]/8 dark:border-[#D4B896] dark:bg-[#D4B896]/12"
                          : "border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600"
                      }`}
                    >
                      <span
                        className={`block text-xs font-semibold ${
                          active
                            ? "text-[#4A3728] dark:text-[#D4B896]"
                            : "text-zinc-900 dark:text-white"
                        }`}
                      >
                        {opt.label}
                      </span>
                      <span className="block text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                        {opt.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2">
                <Ruler className="w-3.5 h-3.5 text-[#4A3728] dark:text-[#D4B896]" />
                Medidas referenciales (cm)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={width}
                    onChange={(e) => {
                      setWidth(sanitizeMeasure(e.target.value));
                      if (errors.width)
                        setErrors((prev) => ({ ...prev, width: "" }));
                    }}
                    placeholder={isCocina ? "Largo total (ej. 320)" : "Ancho (ej. 200)"}
                    aria-label={isCocina ? "Largo total en centímetros" : "Ancho en centímetros"}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-zinc-50/70 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none ${
                      errors.width
                        ? "border-red-500"
                        : "border-zinc-300 dark:border-zinc-700 focus:border-[#4A3728]"
                    }`}
                  />
                  {errors.width && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 shrink-0" />
                      {errors.width}
                    </p>
                  )}
                </div>

                <input
                  type="text"
                  inputMode="decimal"
                  value={height}
                  onChange={(e) => setHeight(sanitizeMeasure(e.target.value))}
                  placeholder="Alto (ej. 240)"
                  aria-label="Alto aproximado en centímetros"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
                />

                <input
                  type="text"
                  inputMode="decimal"
                  value={depth}
                  onChange={(e) => setDepth(sanitizeMeasure(e.target.value))}
                  placeholder={isCocina ? "Fondo (ej. 60)" : "Fondo (ej. 55)"}
                  aria-label="Profundidad aproximada en centímetros"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2">
                Elementos adicionales (opcional)
              </span>
              <div className="flex flex-wrap gap-2">
                {extrasList.map((extra) => {
                  const isOn = selectedExtras.includes(extra);
                  return (
                    <button
                      key={extra}
                      type="button"
                      aria-pressed={isOn}
                      onClick={() => toggleExtra(extra)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                        isOn
                          ? "bg-[#4A3728] text-white border-[#4A3728] dark:bg-[#D4B896] dark:text-zinc-950 dark:border-[#D4B896]"
                          : "bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-[#4A3728]"
                      }`}
                    >
                      {extra}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`spec-name-${serviceSlug}`}
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  Tu nombre *
                </label>
                <input
                  id={`spec-name-${serviceSlug}`}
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
                      : "border-zinc-300 dark:border-zinc-700 focus:border-[#4A3728]"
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
                  htmlFor={`spec-phone-${serviceSlug}`}
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  WhatsApp *
                </label>
                <input
                  id={`spec-phone-${serviceSlug}`}
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone)
                      setErrors((prev) => ({ ...prev, phone: "" }));
                  }}
                  placeholder="Ej. 099 123 4567"
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-zinc-50/70 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none ${
                    errors.phone
                      ? "border-red-500"
                      : "border-zinc-300 dark:border-zinc-700 focus:border-[#4A3728]"
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor={`spec-city-${serviceSlug}`}
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  Sector o ciudad
                </label>
                <select
                  id={`spec-city-${serviceSlug}`}
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    if (errors.otherCity)
                      setErrors((prev) => ({ ...prev, otherCity: "" }));
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
                >
                  {ECUADOR_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor={`spec-timeline-${serviceSlug}`}
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  ¿Cuándo deseas instalar?
                </label>
                <select
                  id={`spec-timeline-${serviceSlug}`}
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none"
                >
                  <option value="Lo antes posible">Lo antes posible</option>
                  <option value="En 1 a 2 meses">En 1 a 2 meses</option>
                  <option value="Estoy en fase de obra o diseño">
                    Estoy en fase de obra / diseño
                  </option>
                  <option value="Solo cotización referencial">
                    Solo cotización referencial
                  </option>
                </select>
              </div>
            </div>

            {city === "Otra ciudad de Ecuador" && (
              <div>
                <label
                  htmlFor={`spec-other-city-${serviceSlug}`}
                  className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
                >
                  Especifica tu ciudad *
                </label>
                <input
                  id={`spec-other-city-${serviceSlug}`}
                  type="text"
                  value={otherCity}
                  onChange={(e) => {
                    setOtherCity(e.target.value);
                    if (errors.otherCity)
                      setErrors((prev) => ({ ...prev, otherCity: "" }));
                  }}
                  placeholder="Ej. Cuenca, Guayaquil, Ambato, Santo Domingo..."
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-zinc-50/70 dark:bg-zinc-900 text-zinc-900 dark:text-white focus:outline-none ${
                    errors.otherCity
                      ? "border-red-500"
                      : "border-zinc-300 dark:border-zinc-700 focus:border-[#4A3728]"
                  }`}
                />
                {errors.otherCity && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3 shrink-0" />
                    {errors.otherCity}
                  </p>
                )}
              </div>
            )}

            <div>
              <label
                htmlFor={`spec-notes-${serviceSlug}`}
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-1.5"
              >
                Detalles adicionales (opcional)
              </label>
              <textarea
                id={`spec-notes-${serviceSlug}`}
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  isCocina
                    ? "Ej. necesito mesón para cocina de 5 quemadores, alacena hasta el techo o combinación con mueble de baño."
                    : "Ej. espacio de 2.40 m con columna en esquina, cajonera de 6 gavetas o puerta de paso a juego."
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50/70 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-white focus:border-[#4A3728] focus:outline-none resize-none"
              />
            </div>

            {submitted && (
              <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-start gap-2.5 text-xs text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
                <span>
                  Resumen preparado y abierto en WhatsApp. Puedes adjuntar fotos o medidas desde el chat para recibir tu proforma.
                </span>
              </div>
            )}

            <button
              type="submit"
              className="w-full h-12 rounded-full bg-[#166534] hover:bg-[#14532d] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.99] cursor-pointer"
            >
              <Whatsapp className="w-5 h-5" aria-hidden="true" />
              <span>
                {isCocina
                  ? "Enviar cotización de cocina por WhatsApp"
                  : "Enviar cotización de clóset por WhatsApp"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
