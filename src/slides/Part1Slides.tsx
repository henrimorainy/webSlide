import { motion } from "framer-motion";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Cog,
  FileSpreadsheet,
  GraduationCap,
  Handshake,
  Layers,
  Box,
  MapPin,
  Plane,
  Route,
  Search,
  Shield,
  Smartphone,
  Target,
  TrendingUp,
  Users,
  Zap,
  Globe,
  Mail,
} from "lucide-react";
import { LogoADEMA, LogoENI, LogoUnivFianar } from "../components/Visuals";

const ease = [0.19, 0.76, 0.24, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

/* =========================================================
   SLIDE 1 — Avant de commencer
   ========================================================= */
export function Slide01AvantDeCommencer() {
  const consignes = [
    {
      icon: Smartphone,
      num: "01",
      title: "Téléphone en mode silencieux",
      text: "Merci de mettre votre téléphone en mode silencieux",
    },
    {
      icon: Users,
      num: "02",
      title: "Temps d'échanges",
      text: "Les échanges auront lieu en fin de présentation",
    },
    {
      icon: Route,
      num: "03",
      title: "Confort de l'auditoire",
      text: "Merci d'éviter les déplacements pendant l'exposé",
    },
  ];

  return (
    <div className="flex flex-col justify-between gap-6 max-w-5xl">
      <div className="max-w-2xl">
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Embarquement · Consignes
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-5xl sm:text-7xl mt-2">
          Avant de commencer<span className="text-[#ab694b]">.</span>
        </motion.h1>
        <motion.p {...fadeUp(0.16)} className="text-base sm:text-lg text-[#4d5d51] font-medium mt-3">
          Quelques consignes, merci de votre attention
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {consignes.map((c, idx) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={c.num}
              {...fadeUp(0.22 + idx * 0.09)}
              className="slide-card p-5 flex flex-col gap-3.5 hover:-translate-y-1 transition-transform"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-xl bg-[#334637] text-[#fbfaed] grid place-items-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-mono-label text-xs text-[#96583e] font-semibold">{c.num}</span>
              </div>
              <p className="text-[15px] font-bold text-[#253a2e] leading-snug">{c.text}</p>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        {...fadeUp(0.5)}
        className="slide-card-accent px-5 py-3.5 flex items-center gap-3 max-w-2xl"
      >
        <Plane className="w-4 h-4 text-[#96583e] shrink-0" />
        <p className="text-sm font-semibold text-[#253a2e]">
          Merci pour votre bienveillance et votre écoute durant cette présentation.
        </p>
      </motion.div>
    </div>
  );
}

/* =========================================================
   SLIDE 2 — Page de garde
   ========================================================= */
export function Slide02PageDeGarde() {
  return (
    <div className="flex flex-col justify-between gap-5">
      {/* Institutional Logos */}
      <motion.div {...fadeUp(0)} className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <LogoUnivFianar />
          <LogoENI />
        </div>
        <LogoADEMA />
      </motion.div>

      {/* Main Title Block */}
      <div className="max-w-4xl space-y-3">
        <motion.div {...fadeUp(0.08)} className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#57664d]">
          <span className="font-semibold text-[#253a2e]">UNIVERSITÉ DE FIANARANTSOA</span>
          <span>·</span>
          <span>ÉCOLE NATIONALE D&apos;INFORMATIQUE</span>
        </motion.div>

        <motion.p {...fadeUp(0.14)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          MÉMOIRE DE FIN D&apos;ÉTUDES POUR L&apos;OBTENTION DU DIPLÔME DE MASTER PROFESSIONNEL
        </motion.p>

        <motion.h1
          {...fadeUp(0.2)}
          className="slide-title text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.06] text-[#253a2e]"
        >
          Conception et développement d&apos;une application pour gestion des{" "}
          <span className="text-[#96583e]">redevances aéroportuaires</span> avec statistiques et prévisions assistées par IA
        </motion.h1>

        <motion.div {...fadeUp(0.28)} className="flex flex-wrap items-center gap-2.5 pt-1">
          <span className="px-3 py-1 rounded-full bg-[#334637] text-[#fbfaed] text-xs font-bold">
            Cas de la société ADEMA — Aéroports De Madagascar
          </span>
          <span className="px-3 py-1 rounded-full bg-white/80 border border-[#3f533e]/25 text-xs font-semibold text-[#253a2e]">
            Mention : Informatique
          </span>
          <span className="px-3 py-1 rounded-full bg-white/80 border border-[#3f533e]/25 text-xs font-semibold text-[#253a2e]">
            Parcours : Ingénierie Logicielle et Système d&apos;Information
          </span>
        </motion.div>
      </div>

      {/* Presenter & Dates */}
      <motion.div
        {...fadeUp(0.36)}
        className="slide-card p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl"
      >
        <div>
          <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#96583e]">Présenté par</div>
          <div className="text-base font-extrabold text-[#253a2e] mt-0.5">FENOFITIAVANA Harilalao Patricia</div>
        </div>
        <div>
          <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#57664d]">Année universitaire</div>
          <div className="text-base font-bold text-[#253a2e] mt-0.5">2025 – 2026</div>
        </div>
        <div>
          <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#57664d]">Date de soutenance</div>
          <div className="text-base font-bold text-[#253a2e] mt-0.5">4 décembre 2026</div>
        </div>
      </motion.div>
    </div>
  );
}

/* =========================================================
   SLIDE 3 — Remerciements (Corrigé : mémoire & soutenance, plus "voyage")
   ========================================================= */
export function Slide03Remerciements() {
  const people = [
    { name: "Pr HAJALALAINA Aimé Richard", role: "Président de l'Université de Fianarantsoa" },
    { name: "Pr. MAHATODY Thomas", role: "Directeur de l'École Nationale d'Informatique" },
    { name: "M. JOSEFA RAZANAKOLONA Rado Nirina", role: "Encadreur professionnel, ADEMA" },
    { name: "M. RALAIVAO Jean Christian", role: "Responsable de la Mention Informatique" },
    { name: "Mme RATIANANTITRA Volatiana Marielle", role: "Responsable du parcours ILSI" },
    { name: "M. ANDRIANIAINA Jean Germain", role: "Directeur Général de l'ADEMA" },
  ];

  return (
    <div className="flex flex-col justify-between gap-4">
      <div className="max-w-2xl">
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Reconnaissance académique &amp; professionnelle
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-5xl sm:text-7xl mt-1.5">
          Remerciements<span className="text-[#ab694b]">.</span>
        </motion.h1>
        <motion.p {...fadeUp(0.15)} className="text-sm sm:text-base text-[#4d5d51] font-medium mt-2">
          À celles et ceux qui ont accompagné et soutenu la réalisation de ce mémoire de fin d&apos;études.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
        {people.map((person, idx) => (
          <motion.div
            key={person.name}
            {...fadeUp(0.2 + idx * 0.06)}
            className="slide-card px-4 py-3 flex items-center gap-3.5"
          >
            <div className="w-9 h-9 rounded-full bg-[#334637]/10 border border-[#334637]/25 text-[#96583e] grid place-items-center shrink-0">
              <Handshake className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <p className="text-sm sm:text-[15px] font-extrabold text-[#253a2e] leading-snug truncate">
                {person.name}
              </p>
              <p className="text-xs sm:text-[13px] text-[#4d5d51] font-medium leading-snug">
                {person.role}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div {...fadeUp(0.58)} className="slide-card-accent px-5 py-3.5">
        <p className="text-xs sm:text-sm text-[#253a2e] leading-relaxed font-medium">
          Ma reconnaissance va également à <strong>M. RATIARSON Venot</strong>, encadreur pédagogique, à{" "}
          <strong>l&apos;équipe de l&apos;ADEMA</strong> pour son accueil, aux <strong>membres du jury</strong> pour
          leur disponibilité, ainsi qu&apos;à <strong>ma famille et mes proches</strong> pour leur soutien tout au long
          de ce parcours.
        </p>
      </motion.div>
    </div>
  );
}

/* =========================================================
   SLIDE 4 — Introduction (Contexte)
   ========================================================= */
export function Slide04Introduction() {
  const items = [
    {
      icon: Plane,
      label: "Introduction",
      text: "Le transport aérien à Madagascar repose sur des redevances aéroportuaires (atterrissage, stationnement, passager, RBFA, balisage, SSLI, SANA, avitaillement...) perçues par l'ADEMA auprès des compagnies aériennes et des fournisseurs de carburant.",
      accent: false,
    },
    {
      icon: Route,
      label: "Situation actuelle",
      text: "Aujourd'hui, ce traitement repose sur des saisies manuelles, puis calculées sous Excel — un processus lent, sensible aux erreurs et difficile à consolider entre aéroports.",
      accent: false,
    },
    {
      icon: Target,
      label: "Objectif",
      text: "Concevoir et développer une application web qui automatise et fiabilise la gestion des redevances, avec statistiques et prévisions assistées par IA.",
      accent: true,
    },
    {
      icon: Zap,
      label: "Enjeu",
      text: "Réduire les erreurs de calcul, accélérer la facturation et permettre un vrai pilotage de l'activité.",
      accent: false,
    },
    {
      icon: Handshake,
      label: "Cadre du stage",
      text: "Stage de six mois (18 mai – 18 novembre 2026) à l'ADEMA, mené selon une démarche AGILE / SCRUM.",
      accent: false,
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Contexte du projet
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Introduction<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-6 gap-3.5">
        {items.map((item, idx) => {
          const Icon = item.icon;
          const spanClass = idx < 2 ? "md:col-span-3" : "md:col-span-2";
          return (
            <motion.div
              key={item.label}
              {...fadeUp(0.14 + idx * 0.08)}
              className={`${spanClass} ${item.accent ? "slide-card-dark" : "slide-card"} p-4 sm:p-5 flex flex-col gap-2.5`}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-lg grid place-items-center shrink-0 ${
                    item.accent ? "bg-[#ab694b] text-white" : "bg-[#334637]/10 text-[#96583e]"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className={`font-mono-label text-xs uppercase tracking-[0.12em] font-semibold ${
                    item.accent ? "text-[#d4dfc3]" : "text-[#96583e]"
                  }`}
                >
                  {item.label}
                </span>
              </div>
              <p className={`text-xs sm:text-sm leading-relaxed ${item.accent ? "text-[#fbfaed]/92" : "text-[#253a2e]"}`}>
                {item.text}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 5 — Plan de la présentation (avec Morph vers Séparateurs!)
   ========================================================= */
export function Slide05Plan({ onJump }: { onJump?: (slideIndex: number) => void }) {
  const steps = [
    { num: "01", title: "Présentations", desc: "L'ENI, l'ADEMA et le contexte du projet.", target: 5 },
    { num: "02", title: "Analyse & Conception", desc: "Existant, solution, démarche AGILE/SCRUM, conception et architecture.", target: 10 },
    { num: "03", title: "Réalisation", desc: "Technologies, moteur de calcul et workflow de validation.", target: 20 },
    { num: "04", title: "Démonstration", desc: "Aperçu de la plateforme en fonctionnement.", target: 25 },
  ];

  return (
    <div className="flex flex-col gap-7">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Itinéraire de la soutenance
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Plan de la présentation<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      {/* Flight trajectory */}
      <div className="relative pt-6">
        <div className="hidden md:flex items-center absolute top-[2.65rem] left-4 right-4 z-0">
          <div className="w-8 h-8 rounded-full bg-[#334637] text-[#fbfaed] grid place-items-center shrink-0 shadow-sm">
            <Plane className="w-4 h-4 rotate-45" />
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease }}
            className="flex-1 h-[2px] border-t-2 border-dashed border-[#96583e]/60 origin-left"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative z-10">
          {steps.map((s, idx) => (
            <motion.button
              type="button"
              key={s.num}
              {...fadeUp(0.16 + idx * 0.1)}
              onClick={() => onJump?.(s.target)}
              className="slide-card p-5 text-left flex flex-col gap-3 hover:-translate-y-1.5 hover:border-[#96583e]/50 transition-all cursor-pointer"
            >
              <motion.div
                layoutId={`section-badge-${s.num}`}
                className="w-11 h-11 rounded-full bg-[#334637] text-[#fbfaed] font-mono-label text-sm font-bold grid place-items-center shadow-sm"
              >
                {s.num}
              </motion.div>
              <motion.h2 layoutId={`section-title-${s.num}`} className="text-lg font-extrabold text-[#253a2e]">
                {s.title}
              </motion.h2>
              <p className="text-xs sm:text-sm text-[#4d5d51] leading-relaxed">{s.desc}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 6 — Séparateur 01 : Présentations
   ========================================================= */
export function Slide06Sep01() {
  return (
    <div className="flex flex-col justify-center max-w-2xl gap-5 py-6">
      <div className="flex items-center gap-4">
        <motion.div
          layoutId="section-badge-01"
          className="w-16 h-16 rounded-2xl bg-[#334637] text-[#fbfaed] font-mono-label text-2xl font-bold grid place-items-center shadow-md"
        >
          01
        </motion.div>
        <div className="w-12 h-12 rounded-xl bg-white/80 border border-[#3f533e]/20 text-[#96583e] grid place-items-center">
          <Building2 className="w-6 h-6" />
        </div>
      </div>
      <motion.p {...fadeUp(0.1)} className="slide-eyebrow">
        <span className="slide-eyebrow-rule" />
        Partie 01 · Structures &amp; Contexte
      </motion.p>
      <motion.h1 layoutId="section-title-01" className="slide-title text-6xl sm:text-8xl">
        Présentations<span className="text-[#ab694b]">.</span>
      </motion.h1>
      <motion.p {...fadeUp(0.2)} className="text-lg sm:text-xl text-[#4d5d51] font-medium">
        L&apos;École Nationale d&apos;Informatique et l&apos;ADEMA
      </motion.p>
    </div>
  );
}

/* =========================================================
   SLIDE 7 — Présentation de l'ENI
   ========================================================= */
export function Slide07ENI() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <motion.p {...fadeUp(0)} className="slide-eyebrow">
            <span className="slide-eyebrow-rule" />
            Établissement de formation
          </motion.p>
          <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
            Présentation de l&apos;ENI<span className="text-[#ab694b]">.</span>
          </motion.h1>
        </div>
        <motion.div {...fadeUp(0.12)}>
          <LogoENI />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Highlight KPI */}
        <motion.div {...fadeUp(0.16)} className="md:col-span-4 slide-card-dark p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <GraduationCap className="w-7 h-7 text-[#d4dfc3]" />
            <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#d4dfc3]">Depuis 1983</span>
          </div>
          <div>
            <div className="font-serif-display text-6xl text-[#fbfaed]">40+ ans</div>
            <p className="text-sm text-[#d4dfc3] mt-1 font-medium">de formation en informatique</p>
          </div>
          <div className="pt-3 border-t border-white/15 text-xs text-[#fbfaed]/85 space-y-1">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#d98a64]" />
              <span>Créée le 24 mai 1983 (décret N° 83-185)</span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5 text-[#d98a64]" />
              <span>Rattachée à l&apos;Université de Fianarantsoa</span>
            </div>
          </div>
        </motion.div>

        {/* Details */}
        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <motion.div {...fadeUp(0.22)} className="slide-card p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#96583e] font-mono-label text-xs uppercase tracking-[0.1em]">
              <Building2 className="w-4 h-4" /> Identité &amp; Statut
            </div>
            <p className="text-sm font-bold text-[#253a2e]">ENI — École Nationale d&apos;Informatique, Fianarantsoa</p>
            <p className="text-xs sm:text-sm text-[#4d5d51] leading-relaxed">
              Établissement d&apos;enseignement supérieur en informatique, rattaché à l&apos;Université de Fianarantsoa.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.28)} className="slide-card p-5 space-y-2">
            <div className="flex items-center gap-2 text-[#96583e] font-mono-label text-xs uppercase tracking-[0.1em]">
              <Search className="w-4 h-4" /> Missions principales
            </div>
            <p className="text-xs sm:text-sm text-[#253a2e] leading-relaxed">
              Depuis plus de quarante ans, l&apos;ENI forme des ingénieurs et techniciens de haut niveau en informatique
              et systèmes d&apos;information, au service du développement numérique malgache.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.34)} className="slide-card p-5 space-y-2 sm:col-span-2">
            <div className="flex items-center gap-2 text-[#96583e] font-mono-label text-xs uppercase tracking-[0.1em]">
              <GraduationCap className="w-4 h-4" /> Pédagogie
            </div>
            <p className="text-xs sm:text-sm text-[#253a2e] leading-relaxed">
              Une formation ancrée dans la pratique, avec des stages de fin d&apos;études menés au sein d&apos;organismes
              publics et privés ; comme celui à l&apos;origine de ce mémoire.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="slide-card-accent px-5 py-3.5 sm:col-span-2 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <span className="flex items-center gap-2 font-semibold text-[#253a2e]">
              <MapPin className="w-4 h-4 text-[#96583e]" /> Tanambao-Antaninarenina, BP 1487, Fianarantsoa 301
            </span>
            <span className="flex items-center gap-3 font-mono-label text-xs text-[#334637]">
              <span className="inline-flex items-center gap-1"><Globe className="w-3.5 h-3.5 text-[#96583e]" /> www.eni.mg</span>
              <span className="inline-flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-[#96583e]" /> eni@eni.mg</span>
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 8 — Mentions et parcours de l'ENI
   ========================================================= */
export function Slide08MentionsENI() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Offre de formation · ENI
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Mentions et parcours de l&apos;ENI<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div {...fadeUp(0.16)} className="slide-card p-5 space-y-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#334637] text-[#fbfaed] grid place-items-center">
              <Layers className="w-4 h-4" />
            </div>
            <h2 className="font-mono-label text-xs uppercase tracking-[0.14em] font-bold text-[#334637]">
              MENTION INFORMATIQUE
            </h2>
          </div>
          <ul className="space-y-2.5">
            {[
              { text: "Ingénierie Logicielle et Systèmes d'Information (ILSI)", highlight: true },
              { text: "Ingénierie des Systèmes d'Information Intégrés (ISII)", highlight: false },
              { text: "Ingénierie des Systèmes et Réseaux Informatiques (ISRI)", highlight: false },
            ].map((item) => (
              <li
                key={item.text}
                className={`flex items-start gap-2.5 p-2.5 rounded-lg text-sm ${
                  item.highlight ? "bg-[#334637]/10 border border-[#334637]/25 font-bold text-[#253a2e]" : "text-[#4d5d51]"
                }`}
              >
                <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${item.highlight ? "text-[#96583e]" : "text-[#57664d]"}`} />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div {...fadeUp(0.24)} className="slide-card p-5 space-y-3.5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#96583e] text-white grid place-items-center">
              <Box className="w-4 h-4" />
            </div>
            <h2 className="font-mono-label text-xs uppercase tracking-[0.14em] font-bold text-[#96583e]">
              MENTIONS IA ET EXPERTISE DIGITALE
            </h2>
          </div>
          <ul className="space-y-2.5">
            {[
              "GID : Gouvernance et Ingénierie de Données",
              "OCC : Objets Connectés et Cybersécurité",
              "MDi · ASI : Expertise Digitale : Métiers du Digital, Audit des SI",
            ].map((text) => (
              <li key={text} className="flex items-start gap-2.5 p-2.5 rounded-lg text-sm text-[#4d5d51]">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#57664d]" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div {...fadeUp(0.34)} className="slide-card-dark p-5 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div>
          <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#d98a64]">
            Mention et parcours suivis
          </div>
          <p className="text-sm text-[#fbfaed] mt-1.5 leading-relaxed">
            Mon Master s&apos;inscrit dans le parcours <strong>Génie Logiciel et Bases de Données (GB)</strong>, devenu{" "}
            <strong>ILSI en 2026</strong>, au cœur des compétences mobilisées pour ce projet.
          </p>
        </div>
        <div className="md:border-l md:border-white/15 md:pl-5">
          <p className="text-xs sm:text-sm text-[#d4dfc3] leading-relaxed">
            Ces formations préparent des professionnels aptes à répondre aux besoins du marché numérique malgache et
            international.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

/* =========================================================
   SLIDE 9 — Présentation de l'organisme d'accueil (ADEMA)
   ========================================================= */
export function Slide09ADEMA() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <motion.p {...fadeUp(0)} className="slide-eyebrow">
            <span className="slide-eyebrow-rule" />
            Organisme d&apos;accueil
          </motion.p>
          <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-5xl mt-1">
            ADEMA — Aéroports De Madagascar<span className="text-[#ab694b]">.</span>
          </motion.h1>
        </div>
        <motion.div {...fadeUp(0.12)}>
          <LogoADEMA />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
        <motion.div {...fadeUp(0.16)} className="md:col-span-4 slide-card-dark p-5 flex flex-col justify-between gap-3">
          <div>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#d98a64]">Chiffre clé</span>
            <div className="font-serif-display text-6xl text-[#fbfaed] mt-1">54</div>
            <p className="text-sm text-[#d4dfc3] font-medium">plateformes exploitées à travers Madagascar</p>
          </div>
          <div className="pt-3 border-t border-white/15 space-y-1.5 text-xs text-[#fbfaed]/85">
            <div><strong>Statut :</strong> Société anonyme de droit privé</div>
            <div><strong>Création :</strong> 5 juillet 1990</div>
            <div><strong>Siège :</strong> Zone Aviation Générale, Ivato — Antananarivo</div>
            <div><strong>Site web :</strong> www.adema.mg</div>
          </div>
        </motion.div>

        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <motion.div {...fadeUp(0.22)} className="slide-card p-4 space-y-1.5">
            <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#96583e]">
              <Plane className="w-4 h-4" /> Missions principales
            </div>
            <p className="text-xs sm:text-sm text-[#253a2e] leading-relaxed">
              Gestion, entretien et exploitation des infrastructures aéroportuaires de Madagascar.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.28)} className="slide-card p-4 space-y-1.5">
            <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#96583e]">
              <Building2 className="w-4 h-4" /> Service d&apos;accueil
            </div>
            <p className="text-xs sm:text-sm text-[#253a2e] leading-relaxed">
              <strong>Direction des Systèmes d&apos;Information</strong>, en lien avec la{" "}
              <strong>Direction du développement commercial</strong>, interlocutrice métier du projet.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.34)} className="slide-card p-4 sm:col-span-2 space-y-1.5">
            <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#57664d]">
              <MapPin className="w-4 h-4 text-[#96583e]" /> Aéroports principaux
            </div>
            <p className="text-xs sm:text-sm text-[#253a2e] leading-relaxed">
              Antsiranana • Toliara • Fianarantsoa • Mahajanga • Toamasina • Sainte-Marie • Morondava • Taolagnaro •
              Sambava • Mananjary … et <strong>44 aérodromes</strong> ouverts à la circulation aérienne publique.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="slide-card-accent p-4 sm:col-span-2 flex items-start gap-3">
            <Search className="w-4 h-4 text-[#96583e] mt-0.5 shrink-0" />
            <p className="text-xs sm:text-sm text-[#253a2e] leading-relaxed">
              <strong>Place du projet :</strong> Pour chacune de ces plateformes, l&apos;ADEMA collecte les statistiques
              de vols et facture les redevances aéroportuaires — le cœur du système présenté.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 10 — Services et missions de l'ADEMA
   ========================================================= */
export function Slide10ServicesADEMA() {
  const services = [
    {
      icon: Shield,
      title: "Exploitation",
      desc: "Coordonner les intervenants et suivre les opérations aériennes sur les plateformes.",
    },
    {
      icon: Cog,
      title: "Infrastructures",
      desc: "Entretenir, maintenir et développer les infrastructures aéroportuaires.",
    },
    {
      icon: TrendingUp,
      title: "Activités aéronautiques",
      desc: "Mouvements d'aéronefs, passagers et fret (statistiques FSA) et valorisation extra-aéronautique.",
    },
    {
      icon: FileSpreadsheet,
      title: "Facturation",
      desc: "Facturer les redevances, principale source de financement : atterrissage, stationnement, passager, RBFA...",
      highlight: true,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Cœur de métier · ADEMA
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Services et missions de l&apos;ADEMA<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map((s, idx) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.title}
              {...fadeUp(0.16 + idx * 0.09)}
              className={`${s.highlight ? "slide-card-dark" : "slide-card"} p-5 flex flex-col gap-3.5`}
            >
              <div
                className={`w-11 h-11 rounded-xl grid place-items-center ${
                  s.highlight ? "bg-[#ab694b] text-white" : "bg-[#334637]/10 text-[#96583e]"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <h2 className={`text-lg font-extrabold ${s.highlight ? "text-[#fbfaed]" : "text-[#253a2e]"}`}>
                {s.title}
              </h2>
              <p className={`text-xs sm:text-sm leading-relaxed ${s.highlight ? "text-[#d4dfc3]" : "text-[#4d5d51]"}`}>
                {s.desc}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
