import { motion } from "framer-motion";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Cog,
  Compass,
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
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

/* =========================================================
   SLIDE 1 — Avant de commencer (Editorial, sans cartes)
   ========================================================= */
export function Slide01AvantDeCommencer() {
  const consignes = [
    { icon: Smartphone, num: "01", text: "Merci de mettre votre téléphone en mode silencieux" },
    { icon: Users, num: "02", text: "Les échanges auront lieu en fin de présentation" },
    { icon: Route, num: "03", text: "Merci d'éviter les déplacements pendant l'exposé" },
  ];

  return (
    <div className="flex flex-col justify-between gap-7 max-w-4xl">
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

      <div>
        <div className="section-heading mb-2">
          <Plane className="w-3.5 h-3.5 text-[#96583e]" />
          <span>Consignes de salle</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-4">
          {consignes.map((c, idx) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.num}
                {...fadeUp(0.22 + idx * 0.09)}
                className="flex items-start gap-3.5 py-4 border-t border-[#3f533e]/20"
              >
                <div className="credit-number text-[#96583e]">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <span className="font-mono-label text-[10px] tracking-[0.14em] text-[#96583e]">{c.num}</span>
                  <p className="text-[15px] font-bold text-[#253a2e] leading-snug">{c.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.p {...fadeUp(0.5)} className="ed-note text-sm sm:text-base font-medium max-w-2xl">
        Merci pour votre bienveillance et votre écoute durant cette présentation.
      </motion.p>
    </div>
  );
}

/* =========================================================
   SLIDE 2 — Page de garde (Editorial, épuré)
   ========================================================= */
export function Slide02PageDeGarde() {
  return (
    <div className="flex flex-col justify-between gap-6">
      <motion.div {...fadeUp(0)} className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <LogoUnivFianar />
          <LogoENI />
        </div>
        <LogoADEMA />
      </motion.div>

      <div className="max-w-4xl space-y-3">
        <motion.div
          {...fadeUp(0.08)}
          className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#57664d]"
        >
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
          className="slide-title text-3xl sm:text-5xl lg:text-[3.45rem] leading-[1.05] text-[#253a2e]"
        >
          Conception et développement d&apos;une application pour gestion des{" "}
          <span className="text-[#96583e]">redevances aéroportuaires</span> avec statistiques et prévisions assistées par IA
        </motion.h1>

        <motion.div {...fadeUp(0.28)} className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-2 text-xs sm:text-sm text-[#4d5d51]">
          <span className="font-bold text-[#253a2e]">Cas de la société ADEMA — Aéroports De Madagascar</span>
          <span className="text-[#96583e]">•</span>
          <span>Mention : <strong>Informatique</strong></span>
          <span className="text-[#96583e]">•</span>
          <span>Parcours : <strong>Ingénierie Logicielle et Système d&apos;Information</strong></span>
        </motion.div>
      </div>

      <motion.div
        {...fadeUp(0.36)}
        className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl pt-4 border-t border-[#3f533e]/22"
      >
        <div>
          <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#96583e]">Présenté par</div>
          <div className="text-base font-extrabold text-[#253a2e] mt-1">FENOFITIAVANA Harilalao Patricia</div>
        </div>
        <div>
          <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#57664d]">Année universitaire</div>
          <div className="text-base font-bold text-[#253a2e] mt-1">2025 – 2026</div>
        </div>
        <div>
          <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#57664d]">Date de soutenance</div>
          <div className="text-base font-bold text-[#253a2e] mt-1">4 décembre 2026</div>
        </div>
      </motion.div>
    </div>
  );
}

/* =========================================================
   SLIDE 3 — Remerciements (Design ORIGINAL préservé, seul le texte corrigé)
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
    <div className="flex flex-col justify-between gap-5">
      <div className="max-w-2xl">
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Soutenance de fin d&apos;études
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-6xl sm:text-8xl mt-1">
          Remerciements<span className="text-[#ab694b]">.</span>
        </motion.h1>
        <motion.p {...fadeUp(0.15)} className="text-base sm:text-lg text-[#4d5d51] font-medium mt-2">
          À celles et ceux qui ont accompagné et soutenu la réalisation de ce mémoire.
        </motion.p>
      </div>

      <section aria-labelledby="acknowledgments-title">
        <div className="section-heading">
          <Compass className="w-4 h-4 text-[#96583e]" />
          <h2 id="acknowledgments-title">Avec toute ma gratitude</h2>
        </div>

        <ol className="credit-list">
          {people.map(({ name, role }, idx) => (
            <motion.li key={name} {...fadeUp(0.2 + idx * 0.06)} className="credit">
              <span className="credit-number" aria-hidden="true">
                <Handshake className="w-4 h-4 text-[#96583e]" />
              </span>
              <div>
                <p className="credit-name">{name}</p>
                <p className="credit-role">{role}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </section>

      <motion.p {...fadeUp(0.56)} className="ed-note text-xs sm:text-sm leading-relaxed text-[#4d5d51] max-w-5xl">
        Ma reconnaissance va également à <strong className="text-[#253a2e]">M. RATIARSON Venot</strong>, encadreur
        pédagogique, à <strong className="text-[#253a2e]">l&apos;équipe de l&apos;ADEMA</strong> pour son accueil, aux{" "}
        <strong className="text-[#253a2e]">membres du jury</strong> pour leur disponibilité, ainsi qu&apos;à{" "}
        <strong className="text-[#253a2e]">ma famille et mes proches</strong> pour leur soutien tout au long de ce
        parcours.
      </motion.p>
    </div>
  );
}

/* =========================================================
   SLIDE 4 — Introduction (Contexte) — Lignes éditoriales
   ========================================================= */
export function Slide04Introduction() {
  const items = [
    {
      icon: Plane,
      label: "Introduction",
      text: "Le transport aérien à Madagascar repose sur des redevances aéroportuaires (atterrissage, stationnement, passager, RBFA, balisage, SSLI, SANA, avitaillement...) perçues par l'ADEMA auprès des compagnies aériennes et des fournisseurs de carburant.",
    },
    {
      icon: Route,
      label: "Situation actuelle",
      text: "Aujourd'hui, ce traitement repose sur des saisies manuelles, puis calculées sous Excel — un processus lent, sensible aux erreurs et difficile à consolider entre aéroports.",
    },
    {
      icon: Target,
      label: "Objectif",
      text: "Concevoir et développer une application web qui automatise et fiabilise la gestion des redevances, avec statistiques et prévisions assistées par IA.",
      highlight: true,
    },
    {
      icon: Zap,
      label: "Enjeu",
      text: "Réduire les erreurs de calcul, accélérer la facturation et permettre un vrai pilotage de l'activité.",
    },
    {
      icon: Handshake,
      label: "Cadre du stage",
      text: "Stage de six mois (18 mai – 18 novembre 2026) à l'ADEMA, mené selon une démarche AGILE / SCRUM.",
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.label}
              {...fadeUp(0.14 + idx * 0.07)}
              className={`py-3.5 border-t border-[#3f533e]/20 flex items-start gap-3.5 ${
                item.highlight ? "md:col-span-2 ed-note border-t-0 py-3 my-1 bg-white/35 rounded-r-lg pr-4" : ""
              }`}
            >
              <div className="credit-number text-[#96583e] mt-0.5">
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] font-bold text-[#96583e]">
                  {item.label}
                </span>
                <p className="text-xs sm:text-sm text-[#253a2e] leading-relaxed mt-1">{item.text}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 5 — Plan de la présentation (Trajectoire + Morph)
   ========================================================= */
export function Slide05Plan({ onJump }: { onJump?: (slideIndex: number) => void }) {
  const steps = [
    { num: "01", title: "Présentations", desc: "L'ENI, l'ADEMA et le contexte du projet.", target: 5 },
    { num: "02", title: "Analyse & Conception", desc: "Existant, solution, démarche AGILE/SCRUM, conception et architecture.", target: 10 },
    { num: "03", title: "Réalisation", desc: "Technologies, moteur de calcul et workflow de validation.", target: 20 },
    { num: "04", title: "Démonstration", desc: "Aperçu de la plateforme en fonctionnement.", target: 25 },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Itinéraire de la soutenance
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Plan de la présentation<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="relative pt-4">
        <div className="hidden md:flex items-center absolute top-[2.35rem] left-0 right-4 z-0">
          <div className="w-8 h-8 rounded-full bg-[#334637] text-[#fbfaed] grid place-items-center shrink-0">
            <Plane className="w-4 h-4 rotate-45" />
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease }}
            className="flex-1 h-[2px] border-t-2 border-dashed border-[#96583e]/60 origin-left"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
          {steps.map((s, idx) => (
            <motion.button
              type="button"
              key={s.num}
              {...fadeUp(0.16 + idx * 0.1)}
              onClick={() => onJump?.(s.target)}
              className="text-left flex flex-col gap-3 pt-1 group cursor-pointer"
            >
              <motion.div
                layoutId={`section-badge-${s.num}`}
                className="w-11 h-11 rounded-full bg-[#334637] text-[#fbfaed] font-mono-label text-sm font-bold grid place-items-center group-hover:bg-[#96583e] transition-colors"
              >
                {s.num}
              </motion.div>
              <div className="pt-2 border-t border-[#3f533e]/20">
                <motion.h2 layoutId={`section-title-${s.num}`} className="text-lg font-extrabold text-[#253a2e]">
                  {s.title}
                </motion.h2>
                <p className="text-xs sm:text-sm text-[#4d5d51] leading-relaxed mt-1">{s.desc}</p>
              </div>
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
        <div className="credit-number w-12 h-12 text-[#96583e]">
          <Building2 className="w-5 h-5" />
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
   SLIDE 7 — Présentation de l'ENI (Editorial ouvert)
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

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2 border-t border-[#3f533e]/20">
        {/* Left editorial stat column */}
        <motion.div {...fadeUp(0.16)} className="md:col-span-4 flex flex-col justify-between gap-4 md:border-r md:border-[#3f533e]/20 md:pr-6">
          <div>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#96583e]">Ancienneté</span>
            <div className="font-serif-display text-6xl sm:text-7xl text-[#253a2e] leading-none mt-1">40+ ans</div>
            <p className="text-sm text-[#4d5d51] font-medium mt-1">de formation en informatique</p>
          </div>
          <div className="space-y-2 text-xs text-[#4d5d51] pt-3 border-t border-[#3f533e]/15">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-[#96583e]" />
              <span>Créée le 24 mai 1983 (décret N° 83-185)</span>
            </div>
            <div className="flex items-center gap-2">
              <Building2 className="w-3.5 h-3.5 text-[#96583e]" />
              <span>Rattachée à l&apos;Université de Fianarantsoa</span>
            </div>
          </div>
        </motion.div>

        {/* Right typographic details */}
        <div className="md:col-span-8 flex flex-col gap-4">
          <motion.div {...fadeUp(0.22)} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#96583e] font-bold">
                <GraduationCap className="w-4 h-4" /> Identité &amp; Statut
              </div>
              <p className="text-sm font-bold text-[#253a2e] mt-1.5">ENI — École Nationale d&apos;Informatique, Fianarantsoa</p>
              <p className="text-xs sm:text-sm text-[#4d5d51] leading-relaxed mt-1">
                Établissement d&apos;enseignement supérieur en informatique, rattaché à l&apos;Université de Fianarantsoa.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#96583e] font-bold">
                <Search className="w-4 h-4" /> Missions principales
              </div>
              <p className="text-xs sm:text-sm text-[#253a2e] leading-relaxed mt-1.5">
                Depuis plus de quarante ans, l&apos;ENI forme des ingénieurs et techniciens de haut niveau en informatique
                et systèmes d&apos;information, au service du développement numérique malgache.
              </p>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.32)} className="ed-row">
            <div className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#96583e] font-bold">
              Pédagogie
            </div>
            <p className="text-xs sm:text-sm text-[#253a2e] leading-relaxed mt-1">
              Une formation ancrée dans la pratique, avec des stages de fin d&apos;études menés au sein d&apos;organismes
              publics et privés ; comme celui à l&apos;origine de ce mémoire.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="ed-note flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
            <span className="flex items-center gap-2 font-semibold text-[#253a2e]">
              <MapPin className="w-4 h-4 text-[#96583e]" /> Tanambao-Antaninarenina, BP 1487, Fianarantsoa 301
            </span>
            <span className="flex items-center gap-4 font-mono-label text-xs text-[#334637]">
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
   SLIDE 8 — Mentions et parcours de l'ENI (2 colonnes ouvertes)
   ========================================================= */
export function Slide08MentionsENI() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Offre de formation · ENI
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Mentions et parcours de l&apos;ENI<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <motion.div {...fadeUp(0.16)} className="space-y-3">
          <div className="section-heading">
            <Layers className="w-4 h-4 text-[#96583e]" />
            <span>MENTION INFORMATIQUE</span>
          </div>
          <ul className="divide-y divide-[#3f533e]/18">
            {[
              { text: "Ingénierie Logicielle et Systèmes d'Information (ILSI)", highlight: true },
              { text: "Ingénierie des Systèmes d'Information Intégrés (ISII)", highlight: false },
              { text: "Ingénierie des Systèmes et Réseaux Informatiques (ISRI)", highlight: false },
            ].map((item) => (
              <li
                key={item.text}
                className={`flex items-start gap-3 py-3 text-sm ${
                  item.highlight ? "font-extrabold text-[#253a2e]" : "text-[#4d5d51]"
                }`}
              >
                <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${item.highlight ? "text-[#96583e]" : "text-[#57664d]"}`} />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div {...fadeUp(0.24)} className="space-y-3">
          <div className="section-heading">
            <Box className="w-4 h-4 text-[#96583e]" />
            <span>MENTIONS IA ET EXPERTISE DIGITALE</span>
          </div>
          <ul className="divide-y divide-[#3f533e]/18">
            {[
              "GID : Gouvernance et Ingénierie de Données",
              "OCC : Objets Connectés et Cybersécurité",
              "MDi · ASI : Expertise Digitale : Métiers du Digital, Audit des SI",
            ].map((text) => (
              <li key={text} className="flex items-start gap-3 py-3 text-sm text-[#4d5d51]">
                <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#57664d]" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div {...fadeUp(0.34)} className="ed-note grid grid-cols-1 md:grid-cols-2 gap-6 py-1">
        <p className="text-sm text-[#253a2e] leading-relaxed">
          Mon Master s&apos;inscrit dans le parcours <strong>Génie Logiciel et Bases de Données (GB)</strong>, devenu{" "}
          <strong>ILSI en 2026</strong>, au cœur des compétences mobilisées pour ce projet.
        </p>
        <p className="text-xs sm:text-sm text-[#4d5d51] leading-relaxed">
          Ces formations préparent des professionnels aptes à répondre aux besoins du marché numérique malgache et
          international.
        </p>
      </motion.div>
    </div>
  );
}

/* =========================================================
   SLIDE 9 — Présentation de l'organisme d'accueil (ADEMA)
   ========================================================= */
export function Slide09ADEMA() {
  return (
    <div className="flex flex-col gap-5">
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

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-2 border-t border-[#3f533e]/20">
        <motion.div {...fadeUp(0.16)} className="md:col-span-4 flex flex-col justify-between gap-4 md:border-r md:border-[#3f533e]/20 md:pr-6">
          <div>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#96583e]">Chiffre clé</span>
            <div className="font-serif-display text-7xl text-[#253a2e] leading-none mt-1">54</div>
            <p className="text-sm text-[#4d5d51] font-medium mt-1">plateformes exploitées à travers Madagascar</p>
          </div>
          <div className="space-y-1.5 text-xs text-[#4d5d51] pt-3 border-t border-[#3f533e]/15">
            <div><strong className="text-[#253a2e]">Statut :</strong> Société anonyme de droit privé</div>
            <div><strong className="text-[#253a2e]">Création :</strong> 5 juillet 1990</div>
            <div><strong className="text-[#253a2e]">Siège :</strong> Zone Aviation Générale, Ivato — Antananarivo</div>
            <div><strong className="text-[#253a2e]">Site web :</strong> www.adema.mg</div>
          </div>
        </motion.div>

        <div className="md:col-span-8 flex flex-col gap-4">
          <motion.div {...fadeUp(0.22)} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#96583e] font-bold">
                <Plane className="w-4 h-4" /> Missions principales
              </div>
              <p className="text-xs sm:text-sm text-[#253a2e] leading-relaxed mt-1.5">
                Gestion, entretien et exploitation des infrastructures aéroportuaires de Madagascar.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#96583e] font-bold">
                <Building2 className="w-4 h-4" /> Service d&apos;accueil
              </div>
              <p className="text-xs sm:text-sm text-[#253a2e] leading-relaxed mt-1.5">
                <strong>Direction des Systèmes d&apos;Information</strong>, en lien avec la{" "}
                <strong>Direction du développement commercial</strong>, interlocutrice métier du projet.
              </p>
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.3)} className="ed-row">
            <div className="flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.1em] text-[#57664d] font-bold">
              <MapPin className="w-4 h-4 text-[#96583e]" /> Aéroports principaux
            </div>
            <p className="text-xs sm:text-sm text-[#253a2e] leading-relaxed mt-1">
              Antsiranana • Toliara • Fianarantsoa • Mahajanga • Toamasina • Sainte-Marie • Morondava • Taolagnaro •
              Sambava • Mananjary … et <strong>44 aérodromes</strong> ouverts à la circulation aérienne publique.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.38)} className="ed-note flex items-start gap-2.5 text-xs sm:text-sm text-[#253a2e] leading-relaxed">
            <Search className="w-4 h-4 text-[#96583e] mt-0.5 shrink-0" />
            <p>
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
   SLIDE 10 — Services et missions de l'ADEMA (Grille éditoriale ouverte)
   ========================================================= */
export function Slide10ServicesADEMA() {
  const services = [
    {
      num: "01",
      icon: Shield,
      title: "Exploitation",
      desc: "Coordonner les intervenants et suivre les opérations aériennes sur les plateformes.",
    },
    {
      num: "02",
      icon: Cog,
      title: "Infrastructures",
      desc: "Entretenir, maintenir et développer les infrastructures aéroportuaires.",
    },
    {
      num: "03",
      icon: TrendingUp,
      title: "Activités aéronautiques",
      desc: "Mouvements d'aéronefs, passagers et fret (statistiques FSA) et valorisation extra-aéronautique.",
    },
    {
      num: "04",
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2">
        {services.map((s, idx) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.title}
              {...fadeUp(0.16 + idx * 0.08)}
              className={`py-5 border-t border-[#3f533e]/22 flex items-start gap-4 ${
                s.highlight ? "ed-note border-t-0 bg-white/40 rounded-r-xl pr-4 my-1" : ""
              }`}
            >
              <div className={`credit-number ${s.highlight ? "bg-[#334637] text-[#fbfaed] border-[#334637]" : "text-[#96583e]"}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-label text-[10px] text-[#96583e]">{s.num}</span>
                  <h2 className="text-lg font-extrabold text-[#253a2e]">{s.title}</h2>
                </div>
                <p className="text-xs sm:text-sm text-[#4d5d51] leading-relaxed mt-1">{s.desc}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
