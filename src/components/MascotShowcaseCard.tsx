import { useEffect, useState } from 'react';
import {
  Cpu,
  Leaf,
  Lightbulb,
  Maximize2,
  Sparkles,
  Users,
  X,
} from 'lucide-react';

export const MAGGOCITY_MASCOT_SRC = '/assets/aistudio/image_5e33532a.png';

const MASCOT_TRAITS = [
  {
    icon: Cpu,
    title: 'Cerdas IoT',
    desc: 'Kacamata sensor pintar melambangkan pemantauan suhu, kelembaban, dan amonia hub secara real-time.',
  },
  {
    icon: Lightbulb,
    title: 'Inovasi Berdaya',
    desc: 'Bohlam menyala merepresentasikan ide energi bersih dan konversi limbah organik menjadi nilai ekonomi.',
  },
  {
    icon: Leaf,
    title: 'Ekonomi Sirkular',
    desc: 'Daun hijau dan karakter maggot BSF mencerminkan siklus nol sampah menuju kota mandiri.',
  },
  {
    icon: Users,
    title: 'Ramah Komunitas',
    desc: 'Ekspresi ceria mengajak warga, sekolah, dan mitra TamanKuliner aktif memilah dari sumber.',
  },
];

export function MascotShowcaseCard({
  onOpenAssistant,
}: {
  onOpenAssistant?: () => void;
}) {
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  return (
    <>
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Mascot Artwork */}
          <div className="lg:col-span-4 flex justify-center">
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Perbesar ilustrasi Maskot MaggoCity Cerdas Berdaya"
              className="group relative w-full max-w-[260px] aspect-square rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden p-3 transition-transform hover:scale-[1.015] focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <img
                src={MAGGOCITY_MASCOT_SRC}
                alt="Maskot Resmi MaggoCity Cerdas Berdaya"
                className="w-full h-full object-contain"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900/75 text-white text-[11px] font-medium opacity-90 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3 h-3" />
                Perbesar
              </span>
            </button>
          </div>

          {/* Mascot Story & Pillars */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  Identitas Resmi · Maskot MaggoCity
                </p>
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 font-display">
                  Si Cerdas Berdaya — Duta Ekonomi Sirkular
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  Wajah resmi platform MaggoCity dan asisten virtual MaggoAI yang memadukan
                  biokonversi maggot BSF, teknologi sensor cerdas, serta partisipasi aktif warga
                  dalam mewujudkan kota bebas sampah organik.
                </p>
              </div>

              {onOpenAssistant && (
                <button
                  type="button"
                  onClick={onOpenAssistant}
                  className="px-4 py-2 text-xs font-semibold rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 min-h-[40px]"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Sapa MaggoAI
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MASCOT_TRAITS.map((trait) => {
                const Icon = trait.icon;
                return (
                  <div
                    key={trait.title}
                    className="p-3.5 rounded-xl bg-stone-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70 flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                        {trait.title}
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed mt-0.5">
                        {trait.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
          onClick={() => setZoomOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau Maskot Resmi MaggoCity"
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full bg-white rounded-3xl p-5 shadow-2xl border border-slate-200 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-slate-900 font-display">
                  Maskot Resmi MaggoCity — Cerdas Berdaya
                </h3>
                <p className="text-[11px] text-slate-500">
                  Duta biokonversi BSF, sensor IoT, dan gaya hidup nol sampah
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Tutup pratinjau maskot"
                className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="w-full aspect-square rounded-2xl bg-white border border-slate-100 overflow-hidden p-2">
              <img
                src={MAGGOCITY_MASCOT_SRC}
                alt="Maskot Resmi MaggoCity Cerdas Berdaya"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
