import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Cog,
  FileSpreadsheet,
  FileUp,
  Layers,
  Lightbulb,
  Monitor,
  PlaneLanding,
  Receipt,
  RotateCcw,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";

const ease = [0.19, 0.76, 0.24, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

/* =========================================================
   SLIDE 21 — Séparateur 03 : Réalisation
   ========================================================= */
export function Slide21Sep03() {
  return (
    <div className="flex flex-col justify-center max-w-2xl gap-5 py-6">
      <div className="flex items-center gap-4">
        <motion.div
          layoutId="section-badge-03"
          className="w-16 h-16 rounded-2xl bg-[#334637] text-[#fbfaed] font-mono-label text-2xl font-bold grid place-items-center shadow-md"
        >
          03
        </motion.div>
        <div className="w-12 h-12 rounded-xl bg-white/80 border border-[#3f533e]/20 text-[#96583e] grid place-items-center">
          <Cog className="w-6 h-6" />
        </div>
      </div>
      <motion.p {...fadeUp(0.1)} className="slide-eyebrow">
        <span className="slide-eyebrow-rule" />
        Partie 03 · Implémentation &amp; Moteur métier
      </motion.p>
      <motion.h1 layoutId="section-title-03" className="slide-title text-6xl sm:text-8xl">
        Réalisation<span className="text-[#ab694b]">.</span>
      </motion.h1>
      <motion.p {...fadeUp(0.2)} className="text-lg sm:text-xl text-[#4d5d51] font-medium">
        Technologies, moteur de calcul et workflow de validation
      </motion.p>
    </div>
  );
}

/* =========================================================
   SLIDE 22 — Environnement et technologies utilisées
   ========================================================= */
export function Slide22Technologies() {
  const columns = [
    {
      title: "Frontend",
      icon: Layers,
      accent: "#334637",
      items: [
        { name: "React 19", tag: "UI SPA" },
        { name: "TypeScript", tag: "Typage statique" },
        { name: "TailwindCSS 4", tag: "Design System" },
        { name: "Vite", tag: "Bundler rapide" },
      ],
    },
    {
      title: "Backend",
      icon: Server,
      accent: "#96583e",
      items: [
        { name: "Node.js", tag: "Runtime JS" },
        { name: "Express 5", tag: "API REST" },
        { name: "Mongoose", tag: "ODM MongoDB" },
        { name: "JWT", tag: "Auth & RBAC" },
      ],
    },
    {
      title: "Données & outils",
      icon: Wrench,
      accent: "#57664d",
      items: [
        { name: "MongoDB", tag: "Base NoSQL" },
        { name: "Git", tag: "Versionning" },
        { name: "Postman", tag: "Tests API" },
        { name: "Docker", tag: "Conteneurisation" },
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Stack technique
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Environnement et technologies<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {columns.map((col, idx) => {
          const Icon = col.icon;
          return (
            <motion.div key={col.title} {...fadeUp(0.15 + idx * 0.1)} className="slide-card p-5 flex flex-col gap-4">
              <div className="flex items-center gap-3 pb-3 border-b border-[#3f533e]/15">
                <div
                  className="w-10 h-10 rounded-xl text-white grid place-items-center"
                  style={{ backgroundColor: col.accent }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-extrabold text-[#253a2e]">{col.title}</h2>
              </div>

              <div className="grid grid-cols-1 gap-2.5">
                {col.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/75 border border-[#3f533e]/15"
                  >
                    <span className="text-sm font-extrabold text-[#253a2e]">{tech.name}</span>
                    <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#96583e]">
                      {tech.tag}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 23 — Les redevances gérées et leur calcul
   ========================================================= */
export function Slide23Redevances() {
  const redevances = [
    { name: "Atterrissage", unit: "Tonne (MMD)", src: "FSA" },
    { name: "Stationnement", unit: "Heure / Tonne", src: "FSA + groupé" },
    { name: "SSLI", unit: "Forfait", src: "FSA" },
    { name: "SANA", unit: "Forfait", src: "FSA" },
    { name: "Passager", unit: "Passager", src: "Déclaration mensuelle" },
    { name: "RBFA", unit: "Passager embarqué", src: "Déclaration mensuelle" },
    { name: "Balisage", unit: "Forfait / événement", src: "Déclaration mensuelle" },
    { name: "Avitaillement", unit: "Litre (Jet Fuel, Avgas)", src: "Fournisseur carburant" },
  ];

  const steps = [
    { num: "01", title: "Résoudre le tarif", desc: "Aéroport + type + réseau, période de validité ; tarif mono-réseau prioritaire." },
    { num: "02", title: "Déterminer le taux", desc: "Tranche de MMD ou taux unique ; minimum de perception." },
    { num: "03", title: "Convertir en Ariary", desc: "Taux de change à la date ; devise d'origine conservée." },
    { num: "04", title: "Enregistrer", desc: "Base, taux, tarif utilisé et conversion : calcul reconstituable." },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Moteur métier · redevanceService
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-3xl sm:text-5xl mt-1">
          Les redevances gérées et leur calcul<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      {/* 8 redevances */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {redevances.map((r, idx) => (
          <motion.div key={r.name} {...fadeUp(0.12 + idx * 0.04)} className="slide-card px-3.5 py-2.5">
            <div className="text-sm font-extrabold text-[#253a2e]">{r.name}</div>
            <div className="text-[11px] text-[#96583e] font-semibold mt-0.5">{r.unit}</div>
            <div className="font-mono-label text-[10px] text-[#57664d] mt-0.5">{r.src}</div>
          </motion.div>
        ))}
      </div>

      {/* 4-step engine */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {steps.map((s, idx) => (
          <motion.div key={s.num} {...fadeUp(0.35 + idx * 0.06)} className="slide-card-dark p-3.5">
            <div className="flex items-center gap-2">
              <span className="font-mono-label text-xs font-bold text-[#d98a64]">{s.num}</span>
              <h3 className="text-xs sm:text-sm font-extrabold text-[#fbfaed]">{s.title}</h3>
            </div>
            <p className="text-[11px] sm:text-xs text-[#d4dfc3] mt-1.5 leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Business rules */}
      <motion.div {...fadeUp(0.55)} className="slide-card-accent px-4 py-2.5 flex flex-wrap items-center gap-x-6 gap-y-1 text-xs font-semibold text-[#253a2e]">
        <span className="font-mono-label uppercase text-[#96583e]">Règles de gestion :</span>
        <span>• Stationnement : durée arrondie à l&apos;heure supérieure.</span>
        <span>• Avitaillement : facturé au fournisseur, pas à la compagnie.</span>
      </motion.div>
    </div>
  );
}

/* =========================================================
   SLIDE 24 — Cycle de vie et validation des déclarations
   ========================================================= */
export function Slide24Workflow() {
  const declStates = [
    { name: "Brouillon", sub: "saisie / import" },
    { name: "En attente", sub: "verrouillée" },
    { name: "Validée", sub: "redevances calculées" },
    { name: "Facturée", sub: "facture générée" },
  ];

  const roles = [
    {
      icon: FileUp,
      role: "Opérateur de saisie",
      desc: "Importe ou saisit, résout les anomalies, soumet",
      perm: "redevances:gerer",
    },
    {
      icon: CheckCircle2,
      role: "Superviseur",
      desc: "Valide ou renvoie avec commentaire, peut annuler une validation",
      perm: "redevances:valider · annulerValidation",
    },
    {
      icon: Receipt,
      role: "Agent de facturation",
      desc: "Génère, émet et encaisse les factures, les envoie par email",
      perm: "factures:gerer",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Workflow &amp; Contrôle d&apos;accès
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-3xl sm:text-5xl mt-1">
          Cycle de vie et validation<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      {/* Déclaration State Machine */}
      <motion.div {...fadeUp(0.14)} className="slide-card p-4 space-y-3">
        <div className="font-mono-label text-[11px] uppercase tracking-[0.12em] font-bold text-[#334637]">
          Cycle de la déclaration
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {declStates.map((st, i) => (
            <div key={st.name} className="flex items-center gap-2">
              <div className={`px-3.5 py-2 rounded-xl border ${i === 3 ? "bg-[#334637] text-[#fbfaed] border-[#334637]" : "bg-white/85 border-[#3f533e]/25 text-[#253a2e]"}`}>
                <div className="text-xs sm:text-sm font-extrabold">{st.name}</div>
                <div className={`text-[10px] ${i === 3 ? "text-[#d4dfc3]" : "text-[#57664d]"}`}>{st.sub}</div>
              </div>
              {i < declStates.length - 1 && (
                <div className="flex flex-col items-center text-[#96583e]">
                  <span className="font-mono-label text-[9px] font-bold">
                    {i === 0 ? "Soumettre" : i === 1 ? "Valider" : "Facturer"}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-[#4d5d51] pt-1 border-t border-[#3f533e]/12">
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="w-3.5 h-3.5 text-[#96583e]" />
            <strong>Renvoyer (commentaire obligatoire)</strong> → À corriger (re-modifiable) → Corriger puis re-soumettre
          </span>
          <span>• <strong>Annuler la validation</strong> (permission dédiée) : retour en brouillon</span>
        </div>
      </motion.div>

      {/* Facture Cycle */}
      <motion.div {...fadeUp(0.24)} className="slide-card-accent px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold text-[#253a2e]">
          <span className="font-mono-label text-[11px] uppercase text-[#96583e] mr-1">Cycle facture :</span>
          <span className="px-2.5 py-1 rounded-lg bg-white/80 border border-[#3f533e]/20">Brouillon</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#96583e]" />
          <span className="px-2.5 py-1 rounded-lg bg-white/80 border border-[#3f533e]/20">Émise</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#96583e]" />
          <span className="px-2.5 py-1 rounded-lg bg-[#334637] text-[#fbfaed]">Payée</span>
        </div>
        <span className="text-xs text-[#4d5d51]">
          <strong>Annulée :</strong> possible tant que non payée (<code className="font-mono-label text-[#96583e]">factures:annuler</code>)
        </span>
      </motion.div>

      {/* Roles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        {roles.map((r, idx) => {
          const Icon = r.icon;
          return (
            <motion.div key={r.role} {...fadeUp(0.32 + idx * 0.08)} className="slide-card p-4 flex flex-col gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#334637] text-[#fbfaed] grid place-items-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-extrabold text-[#253a2e]">{r.role}</h3>
              </div>
              <p className="text-xs text-[#4d5d51] leading-relaxed">{r.desc}</p>
              <code className="font-mono-label text-[10px] text-[#96583e] bg-[#96583e]/10 px-2 py-1 rounded w-fit">
                {r.perm}
              </code>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 25 — Aperçu fonctionnel de la plateforme
   ========================================================= */
export function Slide25Apercu() {
  const modules = [
    {
      icon: BarChart3,
      title: "Tableau de bord",
      bullets: [
        "Redevances prévues vs réalisées",
        "Répartition par type de redevance",
        "Widgets et KPI selon le rôle",
      ],
      mockLabel: "KPI · Prévisionnel vs Réalisé",
    },
    {
      icon: FileSpreadsheet,
      title: "FSA — Formulaires Statistiques",
      bullets: [
        "Import Excel + détection d'anomalies",
        "Mouvements de vol par aéronef",
        "Redevances calculées automatiquement",
      ],
      mockLabel: "Import FSA · Contrôle auto",
    },
    {
      icon: Receipt,
      title: "Facturation",
      bullets: [
        "Factures PDF, envoi par email",
        "Statuts : émise, payée, annulée",
        "Historique par client / aéroport",
      ],
      mockLabel: "Facture PDF · Suivi paiements",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Modules clés de l&apos;application
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-5xl mt-1">
          Aperçu fonctionnel de la plateforme<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {modules.map((m, idx) => {
          const Icon = m.icon;
          return (
            <motion.div key={m.title} {...fadeUp(0.15 + idx * 0.09)} className="slide-card p-4 flex flex-col gap-3">
              {/* Screenshot frame placeholder */}
              <div className="h-28 rounded-xl bg-gradient-to-br from-[#334637]/10 via-white/80 to-[#96583e]/10 border border-dashed border-[#3f533e]/30 flex flex-col items-center justify-center gap-1.5 text-[#4d5d51]">
                <Monitor className="w-6 h-6 text-[#96583e]" />
                <span className="font-mono-label text-[10px] uppercase tracking-wider">{m.mockLabel}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#334637] text-[#fbfaed] grid place-items-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <h2 className="text-base font-extrabold text-[#253a2e]">{m.title}</h2>
              </div>

              <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#4d5d51]">
                {m.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#57664d] mt-0.5 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>

      <motion.div {...fadeUp(0.45)} className="slide-card-accent p-4 text-xs sm:text-sm text-[#253a2e] leading-relaxed">
        <strong>Autres modules :</strong> Les modules Passager, RBFA, Balisage, Avitaillement et Stationnement groupé,
        la planification (programmes de vols, estimations, comparaisons) et l&apos;administration (utilisateurs, rôles,
        audit) complètent la plateforme — ils seront présentés lors de la démonstration.
      </motion.div>
    </div>
  );
}

/* =========================================================
   SLIDE 26 — Séparateur 04 : Démonstration
   ========================================================= */
export function Slide26Sep04() {
  return (
    <div className="flex flex-col justify-center max-w-3xl gap-5 py-4">
      <div className="flex items-center gap-4">
        <motion.div
          layoutId="section-badge-04"
          className="w-16 h-16 rounded-2xl bg-[#334637] text-[#fbfaed] font-mono-label text-2xl font-bold grid place-items-center shadow-md"
        >
          04
        </motion.div>
        <div className="w-12 h-12 rounded-xl bg-white/80 border border-[#3f533e]/20 text-[#96583e] grid place-items-center">
          <Monitor className="w-6 h-6" />
        </div>
      </div>
      <motion.p {...fadeUp(0.1)} className="slide-eyebrow">
        <span className="slide-eyebrow-rule" />
        Partie 04 · Mise en pratique
      </motion.p>
      <motion.h1 layoutId="section-title-04" className="slide-title text-6xl sm:text-8xl">
        Démonstration<span className="text-[#ab694b]">.</span>
      </motion.h1>
      <motion.p {...fadeUp(0.18)} className="text-lg sm:text-xl text-[#4d5d51] font-medium">
        Aperçu de la plateforme en fonctionnement
      </motion.p>
      <motion.div {...fadeUp(0.28)} className="slide-card-accent p-4 sm:p-5 max-w-2xl">
        <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#96583e] font-bold">
          Scénario de démonstration
        </div>
        <p className="text-sm text-[#253a2e] mt-1 leading-relaxed">
          Import d&apos;un FSA, résolution des anomalies détectées, soumission, validation par le superviseur, puis
          génération de la facture correspondante.
        </p>
      </motion.div>
    </div>
  );
}

/* =========================================================
   SLIDE 27 — Conclusion et perspectives
   ========================================================= */
export function Slide27Conclusion() {
  const realisations = [
    "Calcul automatique de 8 types de redevances.",
    "Workflow de validation avant facturation.",
    "Traçabilité complète (audit) et accès par rôle.",
    "Statistiques, prévisions et assistance IA relue par l'humain.",
    "Démarche SCRUM : 9 sprints, 31 tests, 17 scénarios de recette.",
  ];

  const perspectives = [
    "Renforcer la supervision et les sauvegardes.",
    "Évaluer la transcription IA sur des fiches réelles anonymisées.",
    "Étendre les tests (frontend, bout en bout) et documenter l'API.",
    "Faire évoluer l'assistance IA, toujours sous contrôle humain.",
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Bilan &amp; Ouverture
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Conclusion et perspectives<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <motion.div {...fadeUp(0.16)} className="slide-card p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#3f533e]/15">
            <CheckCircle2 className="w-5 h-5 text-[#334637]" />
            <h2 className="text-lg font-extrabold text-[#334637]">Ce qui a été réalisé</h2>
          </div>
          <ul className="space-y-3">
            {realisations.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[#253a2e] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#57664d] mt-1 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div {...fadeUp(0.24)} className="slide-card-dark p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-white/15">
            <Lightbulb className="w-5 h-5 text-[#d98a64]" />
            <h2 className="text-lg font-extrabold text-[#fbfaed]">Perspectives d&apos;évolution</h2>
          </div>
          <ul className="space-y-3">
            {perspectives.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[#d4dfc3] leading-relaxed">
                <Sparkles className="w-4 h-4 text-[#d98a64] mt-1 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 28 — Remerciements et questions (Atterrissage)
   ========================================================= */
export function Slide28Fin() {
  return (
    <div className="flex flex-col justify-center max-w-2xl gap-6 py-6">
      <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#334637] text-[#fbfaed] w-fit">
        <PlaneLanding className="w-4 h-4 text-[#d98a64]" />
        <span className="font-mono-label text-[11px] uppercase tracking-[0.14em]">Atterrissage · Fin de présentation</span>
      </motion.div>

      <div>
        <motion.h1 {...fadeUp(0.1)} className="slide-title text-5xl sm:text-7xl leading-[0.98]">
          MERCI DE VOTRE ATTENTION<span className="text-[#ab694b]">.</span>
        </motion.h1>
        <motion.p {...fadeUp(0.2)} className="text-2xl sm:text-3xl font-serif-display text-[#96583e] mt-3">
          Avez-vous des questions ?
        </motion.p>
      </div>

      <motion.div {...fadeUp(0.32)} className="slide-card p-5 space-y-1.5 max-w-xl">
        <div className="text-lg font-extrabold text-[#253a2e]">FENOFITIAVANA Harilalao Patricia</div>
        <div className="text-sm font-semibold text-[#4d5d51]">
          Master Informatique — Parcours Génie Logiciel et Bases de Données
        </div>
        <div className="font-mono-label text-xs uppercase tracking-[0.12em] text-[#96583e] pt-1">
          ENI, Université de Fianarantsoa
        </div>
      </motion.div>
    </div>
  );
}
