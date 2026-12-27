"use client";

import { motion } from "framer-motion";
import { Whatsapp } from "@/utils/icons/social";
import { ArrowUpRight } from "@/utils/icons/navigation";
import { Mail, Phone, Users, MapPin, Clock } from "@/utils/icons/ui";
import { ContactForm } from "@/components/shop/contact/ContactForm";

const contactChannels = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    title: "Atención directa",
    description: "Canal más rápido para consultas generales sobre pedidos, horarios o visitas.",
    value: "095 950 4842",
    href: "https://api.whatsapp.com/send/?phone=593959504842&text=Hola%21+Tengo+una+consulta+general.&type=phone_number&app_absent=0",
    external: true,
    icon: Whatsapp,
  },
  {
    id: "phone",
    label: "Teléfono",
    title: "Llamadas",
    description: "Atención telefónica de lunes a viernes en horario de taller.",
    value: "095 950 4842",
    href: "tel:0959504842",
    external: false,
    icon: Phone,
  },
  {
    id: "email",
    label: "Correo",
    title: "Email oficial",
    description: "Para consultas formales, documentación o atención postventa.",
    value: "mueblesmaldonadoec@gmail.com",
    href: "mailto:mueblesmaldonadoec@gmail.com",
    external: false,
    icon: Mail,
  },
  {
    id: "social",
    label: "Redes",
    title: "Comunidad",
    description: "Síguenos en redes para conocer proyectos entregados e inspiración.",
    value: "@muebles_maldonad",
    href: "https://www.instagram.com/muebles_maldonad/",
    external: true,
    icon: Users,
  },
];

const coverageZones = [
  "Quito",
  "Cumbayá y Tumbaco",
  "Valle de los Chillos",
  "Envíos a Ecuador",
];

export default function ContactoPage() {
  return (
    <main className="mt-20 min-h-screen bg-white dark:bg-[#050505] transition-colors duration-300">
      <section className="pt-10 md:pt-16 pb-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl space-y-3"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-[#4A3728] dark:text-[#D4B896]">
            Muebles Maldonado · Quito, Ecuador
          </span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-medium text-zinc-900 dark:text-white leading-tight">
            Contacto
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Encuentra aquí nuestros canales oficiales de comunicación, horarios de atención y la ubicación de nuestra fábrica en el norte de Quito.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactChannels.map((channel) => {
            const Icon = channel.icon;
            return (
              <a
                key={channel.id}
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className="group flex flex-col justify-between p-6 rounded-2xl bg-[#FAF9F7] dark:bg-[#0D0D0D] border border-zinc-200/80 dark:border-zinc-800 hover:border-[#4A3728] dark:hover:border-[#D4B896] transition-all"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200/70 dark:border-zinc-800 flex items-center justify-center mb-4 text-[#4A3728] dark:text-[#D4B896]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    {channel.label}
                  </span>
                  <h2 className="text-base font-medium text-zinc-900 dark:text-white mt-0.5">
                    {channel.title}
                  </h2>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                    {channel.description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A3728] dark:text-[#D4B896] truncate">
                  <span className="truncate">{channel.value}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="py-12 md:py-16 bg-[#FAF9F7]/70 dark:bg-[#080808] border-t border-zinc-200/60 dark:border-zinc-800/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white dark:bg-[#0D0D0D] border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4A3728] dark:text-[#D4B896]">
                Ubicación y horarios
              </span>
              <h2 className="text-2xl font-medium text-zinc-900 dark:text-white">
                Nuestra fábrica en Quito
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Las visitas al taller se atienden con cita previa para brindarte una mejor atención.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-2xl bg-[#FAF9F7] dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#4A3728] dark:text-[#D4B896] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                    Dirección
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-100 mt-0.5">
                    Norte de Quito, Sector Condado Alto
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF9F7] dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-800 flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#4A3728] dark:text-[#D4B896] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block">
                    Horario
                  </span>
                  <p className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-100 mt-0.5">
                    Lunes a viernes: 08:30 – 18:00
                  </p>
                </div>
              </div>
            </div>

            <div className="relative w-full min-h-[280px] flex-1 rounded-2xl overflow-hidden border border-zinc-200/80 dark:border-zinc-800">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.8131877759606!2d-78.52207852622!3d-0.09190273548446162!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d5854e128da845%3A0xe91f40a9dd58a38a!2sMuebles%20Maldonado%20Ec!5e0!3m2!1ses-419!2sec!4v1765848391688!5m2!1ses-419!2sec"
                className="absolute inset-0 w-full h-full grayscale-25 contrast-110 dark:invert-[0.88] dark:hue-rotate-180"
                allowFullScreen
                loading="lazy"
                title="Ubicación de fábrica Muebles Maldonado en Quito"
              />
              <a
                href="https://maps.google.com/?q=Muebles+Maldonado+Quito"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-[#4A3728] hover:bg-[#3a2b20] text-white px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider shadow-md transition-colors"
              >
                <span>Abrir en Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mr-1">
                Cobertura:
              </span>
              {coverageZones.map((zone) => (
                <span
                  key={zone}
                  className="text-xs font-medium px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"
                >
                  {zone}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#0D0D0D] border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4A3728] dark:text-[#D4B896]">
                Mensaje directo
              </span>
              <h2 className="text-2xl font-medium text-zinc-900 dark:text-white">
                Escríbenos
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Déjanos tu consulta sobre horarios, ubicación, garantías o información general y te responderemos a la brevedad.
              </p>
            </div>

            <div className="flex-1 flex flex-col justify-center">
              <ContactForm variant="compact" hideHeader={true} />
            </div>

            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
              <a
                href="https://wa.me/593959504842?text=Hola%20Muebles%20Maldonado,%20quisiera%20agendar%20una%20cita%20previa%20para%20visitar%20su%20f%C3%A1brica%20en%20Quito."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#166534] hover:bg-[#14532d] text-white px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <Whatsapp className="w-4 h-4" aria-hidden="true" />
                <span>Agendar visita previa por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
