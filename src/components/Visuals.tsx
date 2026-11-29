import { motion } from "framer-motion";
import aircraft from "../assets/aircraft.webp?inline";

export function LogoUnivFianar({ className = "h-12 w-auto" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white/80 border border-[#3f533e]/20 shadow-xs ${className}`}>
      <svg viewBox="0 0 40 40" className="w-8 h-8 shrink-0" fill="none">
        <circle cx="20" cy="20" r="18" stroke="#334637" strokeWidth="1.8" fill="#f7f4ec" />
        <path d="M12 24V15l8-4 8 4v9" stroke="#334637" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M10 25h20M16 24v-6h8v6" stroke="#96583e" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="20" cy="14" r="1.8" fill="#96583e" />
      </svg>
      <div className="leading-tight text-left">
        <div className="font-mono-label text-[9px] tracking-[0.14em] uppercase text-[#96583e]">Université</div>
        <div className="text-[11px] font-extrabold text-[#253a2e] tracking-tight">FIANARANTSOA</div>
      </div>
    </div>
  );
}

export function LogoENI({ className = "h-12 w-auto" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-[#334637] text-[#fbfaed] border border-[#334637] shadow-xs ${className}`}>
      <svg viewBox="0 0 40 40" className="w-8 h-8 shrink-0" fill="none">
        <rect x="3" y="3" width="34" height="34" rx="9" stroke="#d4dfc3" strokeWidth="1.5" fill="#253a2e" />
        <path d="M11 14h18M11 20h12M11 26h18" stroke="#fbfaed" strokeWidth="2.1" strokeLinecap="round" />
        <circle cx="28" cy="20" r="2.5" fill="#d98a64" />
      </svg>
      <div className="leading-tight text-left">
        <div className="font-mono-label text-[9px] tracking-[0.16em] uppercase text-[#d4dfc3]">École Nationale</div>
        <div className="text-[12px] font-extrabold tracking-wide">E.N.I</div>
      </div>
    </div>
  );
}

export function LogoADEMA({ className = "h-12 w-auto" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white/85 border border-[#96583e]/35 shadow-xs ${className}`}>
      <svg viewBox="0 0 40 40" className="w-8 h-8 shrink-0" fill="none">
        <circle cx="20" cy="20" r="17" stroke="#96583e" strokeWidth="1.5" strokeDasharray="3 3" />
        <path
          d="M27 11c1.3-1.2 2.8-1 3.2-.4.5.5.3 2-.8 3.2l-3.8 3.8 1.5 6.3-1.5 1.5-2.9-5-3.1 3.1.1 2.4-1.2 1.2-1.4-3-3-1.4 1.2-1.2 2.4.1 3.1-3.1-5-2.9 1.5-1.5 6.3 1.5L27 11Z"
          fill="#334637"
        />
      </svg>
      <div className="leading-tight text-left">
        <div className="text-[12px] font-extrabold text-[#253a2e] tracking-wider">ADEMA</div>
        <div className="font-mono-label text-[8.5px] tracking-[0.1em] uppercase text-[#96583e]">Aéroports De Madagascar</div>
      </div>
    </div>
  );
}

export type FlightPreset =
  | "intro"
  | "cover"
  | "thanks"
  | "plan"
  | "separator"
  | "subtle"
  | "landing";

const PRESETS: Record<
  FlightPreset,
  {
    x: string;
    y: string;
    scale: number;
    rotate: number;
    opacity: number;
    showRadar: boolean;
    showClouds: boolean;
  }
> = {
  intro: { x: "26%", y: "-4%", scale: 0.92, rotate: -6, opacity: 0.95, showRadar: true, showClouds: true },
  cover: { x: "30%", y: "-10%", scale: 0.86, rotate: -10, opacity: 0.88, showRadar: true, showClouds: true },
  thanks: { x: "27%", y: "-14%", scale: 0.95, rotate: -3, opacity: 0.96, showRadar: true, showClouds: false },
  plan: { x: "34%", y: "-26%", scale: 0.62, rotate: -12, opacity: 0.35, showRadar: false, showClouds: true },
  separator: { x: "24%", y: "4%", scale: 1.05, rotate: -8, opacity: 0.92, showRadar: true, showClouds: true },
  subtle: { x: "42%", y: "-34%", scale: 0.56, rotate: -5, opacity: 0.14, showRadar: false, showClouds: false },
  landing: { x: "20%", y: "10%", scale: 1.05, rotate: 9, opacity: 0.98, showRadar: true, showClouds: true },
};

export function PersistentFlightBackdrop({ preset }: { preset: FlightPreset }) {
  const cfg = PRESETS[preset];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[1]" aria-hidden="true">
      {/* Soft clouds */}
      <motion.svg
        viewBox="0 0 1200 600"
        className="absolute inset-0 w-full h-full"
        animate={{ opacity: cfg.showClouds ? 0.55 : 0.12 }}
        transition={{ duration: 0.8, ease: [0.19, 0.76, 0.24, 1] }}
      >
        <g fill="#ffffff" opacity="0.65">
          <path d="M110 140c0-18 15-32 34-32 6 0 12 2 17 5 8-15 24-25 43-25 27 0 49 21 50 47 16 2 28 15 28 31 0 17-14 31-32 31H136c-15 0-26-11-26-26 0-12 8-22 19-25-12-2-19-4-19-6Z" />
          <path d="M880 120c0-15 13-28 29-28 5 0 10 1 15 4 7-13 21-22 37-22 23 0 42 18 43 40 14 2 24 13 24 27 0 15-12 27-28 27H904c-13 0-24-10-24-22 0-10 7-19 16-22-10-2-16-3-16-4Z" />
          <path d="M960 470c0-14 12-25 26-25 5 0 9 1 13 3 6-11 19-19 33-19 20 0 37 16 38 36 12 2 21 11 21 24 0 13-11 24-25 24h-84c-12 0-22-9-22-20Z" />
        </g>
        {/* Subtle global dashed arc */}
        <path
          d="M-40 520 C 260 460, 620 260, 1240 120"
          fill="none"
          stroke="#96583e"
          strokeWidth="1.25"
          strokeDasharray="4 8"
          opacity="0.28"
        />
      </motion.svg>

      {/* Morphing aircraft + radar assembly */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{
          x: cfg.x,
          y: cfg.y,
          scale: cfg.scale,
          opacity: cfg.opacity,
        }}
        transition={{ duration: 0.95, ease: [0.19, 0.76, 0.24, 1] }}
      >
        <div className="relative w-[min(48vw,39rem)] aspect-[620/380]">
          <motion.svg
            viewBox="0 0 620 380"
            fill="none"
            className="absolute inset-0 w-full h-full overflow-visible"
            animate={{ opacity: cfg.showRadar ? 1 : 0 }}
            transition={{ duration: 0.6 }}
          >
            <g stroke="#566b4f" strokeWidth="0.95" opacity="0.28">
              <circle cx="325" cy="188" r="158" />
              <circle cx="325" cy="188" r="122" strokeDasharray="2 5" />
              <circle cx="325" cy="188" r="84" />
              <circle cx="325" cy="188" r="43" />
              <path d="M151 188h348M325 15v346" strokeDasharray="3 5" />
              <g transform="translate(536 263)">
                <circle r="16" />
                <path d="M0-13 3-3l10 3L3 3 0 13-3 3-13 0-3-3 0-13Z" />
              </g>
            </g>
            <path
              d={
                preset === "landing"
                  ? "M44 90 C 175 130, 340 225, 550 295"
                  : "M54 284 C 71 330 165 348 273 312 C 388 275 521 188 555 118 C 565 97 563 74 549 62"
              }
              stroke="#a66a4d"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="3 6"
              opacity="0.75"
            />
            {preset === "landing" && (
              <line x1="250" y1="305" x2="590" y2="305" stroke="#334637" strokeWidth="2.5" strokeDasharray="10 6" opacity="0.55" />
            )}
          </motion.svg>

          <motion.img
            src={aircraft}
            alt=""
            draggable={false}
            className="absolute top-[18%] left-[10%] w-[80%] h-auto drop-shadow-[0_16px_14px_rgba(47,63,48,0.22)] animate-float-slow"
            animate={{ rotate: cfg.rotate }}
            transition={{ duration: 0.95, ease: [0.19, 0.76, 0.24, 1] }}
          />
        </div>
      </motion.div>
    </div>
  );
}

/** Clean UML Use-Case Diagram SVG for Slide 18 */
export function UseCaseDiagramSVG() {
  return (
    <svg viewBox="0 0 760 360" className="w-full h-full" fill="none">
      {/* System boundary */}
      <rect x="145" y="14" width="470" height="332" rx="14" fill="#fffdf8" fillOpacity="0.88" stroke="#334637" strokeWidth="1.6" />
      <text x="380" y="36" textAnchor="middle" fill="#334637" fontSize="11" fontWeight="800" fontFamily="IBM Plex Mono, monospace">
        SYSTÈME DE GESTION DES REDEVANCES — ADEMA
      </text>

      {/* Left Actors */}
      {[
        { y: 78, label: "Opérateur saisie" },
        { y: 175, label: "Superviseur" },
        { y: 272, label: "Admin / Référentiel" },
      ].map((a) => (
        <g key={a.label} transform={`translate(62, ${a.y})`}>
          <circle cx="0" cy="-16" r="8" stroke="#334637" strokeWidth="1.6" fill="#f7f4ec" />
          <path d="M0 -8v16M-11 0h22M0 8l-9 12M0 8l9 12" stroke="#334637" strokeWidth="1.6" strokeLinecap="round" />
          <text x="0" y="34" textAnchor="middle" fill="#253a2e" fontSize="10" fontWeight="700">{a.label}</text>
        </g>
      ))}

      {/* Right Actors */}
      {[
        { y: 95, label: "Agent facturation" },
        { y: 190, label: "Représentant client" },
        { y: 285, label: "Analyste" },
      ].map((a) => (
        <g key={a.label} transform={`translate(696, ${a.y})`}>
          <circle cx="0" cy="-16" r="8" stroke="#96583e" strokeWidth="1.6" fill="#fff9f2" />
          <path d="M0 -8v16M-11 0h22M0 8l-9 12M0 8l9 12" stroke="#96583e" strokeWidth="1.6" strokeLinecap="round" />
          <text x="0" y="34" textAnchor="middle" fill="#253a2e" fontSize="10" fontWeight="700">{a.label}</text>
        </g>
      ))}

      {/* Use Cases */}
      {[
        { cx: 255, cy: 84, rx: 78, ry: 20, label: "Importer / Saisir FSA", fill: "#eef3e8" },
        { cx: 470, cy: 84, rx: 80, ry: 20, label: "Contrôler anomalies", fill: "#f9efe7" },
        { cx: 255, cy: 152, rx: 78, ry: 20, label: "Soumettre déclaration", fill: "#eef3e8" },
        { cx: 470, cy: 152, rx: 82, ry: 20, label: "Valider / Renvoyer", fill: "#f9efe7" },
        { cx: 470, cy: 222, rx: 86, ry: 20, label: "Facturer & Encaisser", fill: "#eef3e8" },
        { cx: 255, cy: 235, rx: 80, ry: 20, label: "Gérer référentiels", fill: "#f4f6f2" },
        { cx: 380, cy: 300, rx: 112, ry: 21, label: "Rapports, Stats & Prévisions IA", fill: "#334637", dark: true },
      ].map((uc) => (
        <g key={uc.label}>
          <ellipse cx={uc.cx} cy={uc.cy} rx={uc.rx} ry={uc.ry} fill={uc.fill} stroke={uc.dark ? "#334637" : "#4d5d51"} strokeWidth="1.3" />
          <text x={uc.cx} y={uc.cy + 4} textAnchor="middle" fill={uc.dark ? "#fbfaed" : "#253a2e"} fontSize="10.5" fontWeight="700">
            {uc.label}
          </text>
        </g>
      ))}

      {/* Include / Extend dashed lines */}
      <path d="M333 84h55" stroke="#96583e" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="361" y="76" textAnchor="middle" fill="#96583e" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">«include»</text>

      <path d="M255 104v28" stroke="#96583e" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="292" y="121" textAnchor="middle" fill="#96583e" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">«include»</text>

      <path d="M333 152h53" stroke="#57664d" strokeWidth="1.4" strokeDasharray="4 3" />
      <text x="361" y="144" textAnchor="middle" fill="#57664d" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">«extend»</text>

      {/* Actor associations */}
      <path d="M84 78L177 84M84 85L177 152M84 175L388 152M84 272L175 235" stroke="#334637" strokeWidth="1.2" opacity="0.65" />
      <path d="M674 95L556 222M674 190L556 222M674 285L492 300" stroke="#96583e" strokeWidth="1.2" opacity="0.65" />
    </svg>
  );
}

/** Clean UML Class Diagram SVG for Slide 19 */
export function ClassDiagramSVG() {
  const boxes = [
    { x: 20, y: 18, w: 148, h: 64, title: "Client", attrs: ["id, nom, email", "Particulier | Cie | Fourn."] },
    { x: 200, y: 18, w: 148, h: 64, title: "Aéronef", attrs: ["immatriculation", "MMD (tonnes), type"] },
    { x: 382, y: 18, w: 158, h: 64, title: "FSA", attrs: ["date, aéroport, statut", "◆ MouvementVol[]"] },
    { x: 576, y: 18, w: 160, h: 64, title: "Facture", attrs: ["numéro, HT, TTC", "échéance, statut"] },

    { x: 20, y: 138, w: 165, h: 72, title: "«abstract» Déclaration", attrs: ["mois, année, statut", "Passager · RBFA · Balisage"] },
    { x: 222, y: 138, w: 156, h: 72, title: "Avitaillement", attrs: ["fournisseur, période", "◆ LigneCarburant[]"] },
    { x: 416, y: 138, w: 148, h: 72, title: "Aéroport", attrs: ["codeOACI, nom", "réseau, actif"] },
    { x: 594, y: 138, w: 142, h: 72, title: "Tarif (daté)", attrs: ["dateEffet, devise", "tranches, minPercept."] },

    { x: 215, y: 264, w: 150, h: 58, title: "Utilisateur", attrs: ["nom, email, actif"] },
    { x: 415, y: 264, w: 155, h: 58, title: "Rôle", attrs: ["code, permissions[]"] },
  ];

  return (
    <svg viewBox="0 0 755 340" className="w-full h-full" fill="none">
      {/* Connectors */}
      <path d="M168 50h32M348 50h34M540 50h36" stroke="#334637" strokeWidth="1.5" />
      <path d="M185 174h37M378 174h38M564 174h30" stroke="#96583e" strokeWidth="1.5" />
      <path d="M460 82v56M365 293h50" stroke="#4d5d51" strokeWidth="1.4" strokeDasharray="3 3" />

      {/* Composition diamonds */}
      <polygon points="382,50 374,45 366,50 374,55" fill="#334637" />
      <polygon points="222,174 214,169 206,174 214,179" fill="#96583e" />

      {/* Hollow inheritance arrow */}
      <polygon points="185,174 196,168 196,180" fill="#fffdf8" stroke="#96583e" strokeWidth="1.4" />

      {boxes.map((b) => (
        <g key={b.title}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="8" fill="#fffdf8" fillOpacity="0.94" stroke="#334637" strokeWidth="1.4" />
          <rect x={b.x} y={b.y} width={b.w} height="22" rx="8" fill="#334637" />
          <rect x={b.x} y={b.y + 14} width={b.w} height="8" fill="#334637" />
          <text x={b.x + b.w / 2} y={b.y + 15} textAnchor="middle" fill="#fbfaed" fontSize="10" fontWeight="800">
            {b.title}
          </text>
          {b.attrs.map((a, i) => (
            <text key={a} x={b.x + 10} y={b.y + 38 + i * 16} fill="#253a2e" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
              {a}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}
