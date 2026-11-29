import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  MapPin,
  Maximize2,
  Minimize2,
  Plane,
  RotateCcw,
  X,
} from "lucide-react";
import { PersistentFlightBackdrop, type FlightPreset } from "./components/Visuals";
import {
  Slide01AvantDeCommencer,
  Slide02PageDeGarde,
  Slide03Remerciements,
  Slide04Introduction,
  Slide05Plan,
  Slide06Sep01,
  Slide07ENI,
  Slide08MentionsENI,
  Slide09ADEMA,
  Slide10ServicesADEMA,
} from "./slides/Part1Slides";
import {
  Slide11Sep02,
  Slide12Existant,
  Slide13FortsFaibles,
  Slide14Solutions,
  Slide15SolutionRetenue,
  Slide16Methodologie,
  Slide17Planification,
  Slide18UseCase,
  Slide19Classes,
  Slide20Architecture,
} from "./slides/Part2Slides";
import {
  Slide21Sep03,
  Slide22Technologies,
  Slide23Redevances,
  Slide24Workflow,
  Slide25Apercu,
  Slide26Sep04,
  Slide27Conclusion,
  Slide28Fin,
} from "./slides/Part3And4Slides";

interface SlideMeta {
  id: number;
  part: string;
  title: string;
  preset: FlightPreset;
  render: (onJump: (idx: number) => void) => React.ReactNode;
}

const SLIDES: SlideMeta[] = [
  { id: 1, part: "Introduction", title: "Avant de commencer", preset: "intro", render: () => <Slide01AvantDeCommencer /> },
  { id: 2, part: "Page de garde", title: "Mémoire de Master Professionnel", preset: "cover", render: () => <Slide02PageDeGarde /> },
  { id: 3, part: "Introduction", title: "Remerciements", preset: "thanks", render: () => <Slide03Remerciements /> },
  { id: 4, part: "Introduction", title: "Introduction (Contexte)", preset: "subtle", render: () => <Slide04Introduction /> },
  { id: 5, part: "Introduction", title: "Plan de la présentation", preset: "plan", render: (onJump) => <Slide05Plan onJump={onJump} /> },
  { id: 6, part: "01 · Présentations", title: "Séparateur — Présentations", preset: "separator", render: () => <Slide06Sep01 /> },
  { id: 7, part: "01 · Présentations", title: "Présentation de l'ENI", preset: "subtle", render: () => <Slide07ENI /> },
  { id: 8, part: "01 · Présentations", title: "Mentions et parcours de l'ENI", preset: "subtle", render: () => <Slide08MentionsENI /> },
  { id: 9, part: "01 · Présentations", title: "Organisme d'accueil : ADEMA", preset: "subtle", render: () => <Slide09ADEMA /> },
  { id: 10, part: "01 · Présentations", title: "Services et missions de l'ADEMA", preset: "subtle", render: () => <Slide10ServicesADEMA /> },
  { id: 11, part: "02 · Analyse & Conception", title: "Séparateur — Analyse & Conception", preset: "separator", render: () => <Slide11Sep02 /> },
  { id: 12, part: "02 · Analyse & Conception", title: "Analyse de l'existant", preset: "subtle", render: () => <Slide12Existant /> },
  { id: 13, part: "02 · Analyse & Conception", title: "Points forts et points faibles", preset: "subtle", render: () => <Slide13FortsFaibles /> },
  { id: 14, part: "02 · Analyse & Conception", title: "Propositions de solutions", preset: "subtle", render: () => <Slide14Solutions /> },
  { id: 15, part: "02 · Analyse & Conception", title: "Solution retenue", preset: "subtle", render: () => <Slide15SolutionRetenue /> },
  { id: 16, part: "02 · Analyse & Conception", title: "Méthodologie AGILE / SCRUM", preset: "subtle", render: () => <Slide16Methodologie /> },
  { id: 17, part: "02 · Analyse & Conception", title: "Planification : 9 sprints", preset: "subtle", render: () => <Slide17Planification /> },
  { id: 18, part: "02 · Analyse & Conception", title: "Diagramme de cas d'utilisation", preset: "subtle", render: () => <Slide18UseCase /> },
  { id: 19, part: "02 · Analyse & Conception", title: "Diagramme de classes global", preset: "subtle", render: () => <Slide19Classes /> },
  { id: 20, part: "02 · Analyse & Conception", title: "Architecture globale", preset: "subtle", render: () => <Slide20Architecture /> },
  { id: 21, part: "03 · Réalisation", title: "Séparateur — Réalisation", preset: "separator", render: () => <Slide21Sep03 /> },
  { id: 22, part: "03 · Réalisation", title: "Environnement & technologies", preset: "subtle", render: () => <Slide22Technologies /> },
  { id: 23, part: "03 · Réalisation", title: "Les 8 redevances et leur calcul", preset: "subtle", render: () => <Slide23Redevances /> },
  { id: 24, part: "03 · Réalisation", title: "Cycle de vie et validation", preset: "subtle", render: () => <Slide24Workflow /> },
  { id: 25, part: "03 · Réalisation", title: "Aperçu fonctionnel", preset: "subtle", render: () => <Slide25Apercu /> },
  { id: 26, part: "04 · Démonstration", title: "Séparateur — Démonstration", preset: "separator", render: () => <Slide26Sep04 /> },
  { id: 27, part: "04 · Conclusion", title: "Conclusion et perspectives", preset: "subtle", render: () => <Slide27Conclusion /> },
  { id: 28, part: "Clôture", title: "Remerciements et questions", preset: "landing", render: () => <Slide28Fin /> },
];

const slideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 44 : -44,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.48, ease: [0.19, 0.76, 0.24, 1] as const },
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -36 : 36,
    scale: 0.985,
    transition: { duration: 0.3, ease: [0.4, 0, 1, 1] as const },
  }),
};

export default function App() {
  const deckRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [playKey, setPlayKey] = useState(0);
  const [gridOpen, setGridOpen] = useState(false);
  const [nativeFullscreen, setNativeFullscreen] = useState(false);
  const [presentationMode, setPresentationMode] = useState(false);

  const current = SLIDES[index];
  const progressPct = ((index + 1) / SLIDES.length) * 100;

  const goTo = useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(SLIDES.length - 1, target));
      setDirection(clamped >= index ? 1 : -1);
      setIndex(clamped);
      setGridOpen(false);
    },
    [index],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const replay = useCallback(() => setPlayKey((k) => k + 1), []);

  const toggleFullscreen = useCallback(async () => {
    const el = deckRef.current;
    if (!el) return;

    if (document.fullscreenElement === el) {
      await document.exitFullscreen();
      return;
    }

    if (presentationMode) {
      setPresentationMode(false);
      return;
    }

    if (document.fullscreenEnabled && el.requestFullscreen) {
      try {
        await el.requestFullscreen();
        return;
      } catch {
        // Fallback to presentation mode
      }
    }

    setPresentationMode(true);
  }, [presentationMode]);

  useEffect(() => {
    const onFs = () => setNativeFullscreen(document.fullscreenElement === deckRef.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.defaultPrevented) return;
      if (e.key === "Escape") {
        if (gridOpen) setGridOpen(false);
        else setPresentationMode(false);
        return;
      }
      if (gridOpen) return;

      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") {
        e.preventDefault();
        goTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goTo(SLIDES.length - 1);
      } else if (e.key.toLowerCase() === "r") {
        replay();
      } else if (e.key.toLowerCase() === "f") {
        void toggleFullscreen();
      } else if (e.key.toLowerCase() === "g") {
        setGridOpen((v) => !v);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [gridOpen, goTo, next, prev, replay, toggleFullscreen]);

  const isFs = nativeFullscreen || presentationMode;

  return (
    <div className="slide-deck" data-presentation={presentationMode} ref={deckRef}>
      <PersistentFlightBackdrop preset={current.preset} />

      <div className="slide-shell">
        {/* Topbar */}
        <header className="topbar">
          <div className="flight-brand">
            <div className="flight-brand-icon">
              <Plane className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="flight-brand-name">Carnet de vol · ADEMA</span>
              <span className="flight-brand-caption">{current.part}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              className="control-btn"
              onClick={prev}
              disabled={index === 0}
              title="Diapositive précédente (←)"
              aria-label="Diapositive précédente"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="control-btn"
              onClick={next}
              disabled={index === SLIDES.length - 1}
              title="Diapositive suivante (→)"
              aria-label="Diapositive suivante"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="control-btn"
              onClick={() => setGridOpen(true)}
              title="Plan des diapositives (G)"
              aria-label="Plan des diapositives"
            >
              <LayoutGrid className="w-4 h-4" />
              <span>Sommaire</span>
            </button>
            <button
              type="button"
              className="control-btn"
              onClick={replay}
              title="Rejouer les animations (R)"
              aria-label="Rejouer les animations"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Rejouer</span>
            </button>
            <button
              type="button"
              className="control-btn control-btn-primary"
              onClick={toggleFullscreen}
              title="Plein écran (F)"
              aria-label={isFs ? "Quitter le plein écran" : "Plein écran"}
            >
              {isFs ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span>{isFs ? "Quitter" : "Plein écran"}</span>
            </button>
          </div>
        </header>

        {/* Main Slide Stage with Shared-Element Morphing */}
        <main className="slide-stage">
          <LayoutGroup>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={`${current.id}-${playKey}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full"
              >
                {current.render(goTo)}
              </motion.div>
            </AnimatePresence>
          </LayoutGroup>
        </main>

        {/* Footer with Flight Progress */}
        <footer className="slide-footer">
          <div className="flex items-center gap-2 shrink-0">
            <MapPin className="w-3.5 h-3.5 text-[#57664d]" />
            <span className="hidden sm:inline">ENI Fianarantsoa · ADEMA Madagascar</span>
            <span className="sm:hidden">ENI · ADEMA</span>
          </div>

          {/* Mini flight progress track */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-4">
            <div className="relative w-full h-1.5 bg-[#3f533e]/15 rounded-full overflow-visible">
              <motion.div
                className="h-full bg-[#96583e] rounded-full"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.45, ease: [0.19, 0.76, 0.24, 1] }}
              />
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 text-[#334637]"
                animate={{ left: `${progressPct}%` }}
                transition={{ duration: 0.45, ease: [0.19, 0.76, 0.24, 1] }}
              >
                <Plane className="w-3.5 h-3.5 rotate-45 fill-[#334637]" />
              </motion.div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setGridOpen(true)}
            className="flex items-center gap-2 hover:text-[#253a2e] transition-colors cursor-pointer shrink-0"
            title="Ouvrir la vue grille (G)"
          >
            <span className="hidden sm:inline">Diapositive</span>
            <strong className="pl-2 border-l border-[#3f533e]/25 text-[#334637] font-semibold">
              {String(current.id).padStart(2, "0")} / {SLIDES.length}
            </strong>
          </button>
        </footer>
      </div>

      {/* Slide Overview Modal */}
      <AnimatePresence>
        {gridOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#253a2e]/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setGridOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              className="w-full max-w-5xl max-h-[85vh] overflow-hidden rounded-2xl bg-[#f7f5f0] border border-[#3f533e]/25 shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#3f533e]/15">
                <div>
                  <h2 className="font-serif-display text-2xl text-[#253a2e]">Sommaire des 28 diapositives</h2>
                  <p className="font-mono-label text-[10px] uppercase tracking-widest text-[#57664d]">
                    Cliquez sur une diapositive pour y accéder · Raccourcis : ← → · F · R · G
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setGridOpen(false)}
                  className="w-9 h-9 rounded-lg border border-[#3f533e]/20 grid place-items-center text-[#253a2e] hover:bg-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {SLIDES.map((s, idx) => (
                  <button
                    type="button"
                    key={s.id}
                    onClick={() => goTo(idx)}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      idx === index
                        ? "bg-[#334637] text-[#fbfaed] border-[#334637] shadow-md"
                        : "bg-white/80 text-[#253a2e] border-[#3f533e]/18 hover:border-[#96583e]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono-label text-[10px] font-bold ${
                          idx === index ? "text-[#d98a64]" : "text-[#96583e]"
                        }`}
                      >
                        {String(s.id).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-mono-label text-[9px] uppercase truncate max-w-[75%] ${
                          idx === index ? "text-[#d4dfc3]" : "text-[#57664d]"
                        }`}
                      >
                        {s.part}
                      </span>
                    </div>
                    <div className="text-xs font-bold mt-1.5 leading-snug">{s.title}</div>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
