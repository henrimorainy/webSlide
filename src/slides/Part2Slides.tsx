import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cog,
  Database,
  FileSpreadsheet,
  FileText,
  FileUp,
  Handshake,
  Lock,
  Network,
  Plane,
  Receipt,
  Route,
  Scale,
  Server,
  Shield,
  TrendingUp,
  Users,
  XCircle,
  Zap,
  Globe,
} from "lucide-react";
import { ClassDiagramSVG, UseCaseDiagramSVG } from "../components/Visuals";

const ease = [0.19, 0.76, 0.24, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease },
});

/* =========================================================
   SLIDE 11 — Séparateur 02 : Analyse & Conception
   ========================================================= */
export function Slide11Sep02() {
  return (
    <div className="flex flex-col justify-center max-w-2xl gap-5 py-6">
      <div className="flex items-center gap-4">
        <motion.div
          layoutId="section-badge-02"
          className="w-16 h-16 rounded-2xl bg-[#334637] text-[#fbfaed] font-mono-label text-2xl font-bold grid place-items-center shadow-md"
        >
          02
        </motion.div>
        <div className="w-12 h-12 rounded-xl bg-white/80 border border-[#3f533e]/20 text-[#96583e] grid place-items-center">
          <Network className="w-6 h-6" />
        </div>
      </div>
      <motion.p {...fadeUp(0.1)} className="slide-eyebrow">
        <span className="slide-eyebrow-rule" />
        Partie 02 · Étude &amp; Modélisation
      </motion.p>
      <motion.h1 layoutId="section-title-02" className="slide-title text-6xl sm:text-8xl">
        Analyse &amp; Conception<span className="text-[#ab694b]">.</span>
      </motion.h1>
      <motion.p {...fadeUp(0.2)} className="text-lg sm:text-xl text-[#4d5d51] font-medium">
        De l&apos;existant à la démarche AGILE / SCRUM
      </motion.p>
    </div>
  );
}

/* =========================================================
   SLIDE 12 — Analyse de l'existant
   ========================================================= */
export function Slide12Existant() {
  const steps = [
    {
      num: "01",
      icon: FileUp,
      title: "Saisie papier",
      desc: "Les agents de chaque aéroport remplissent la FSA (Formulaire Statistique d'Aérodrome) à la main ou sur Excel.",
    },
    {
      num: "02",
      icon: Route,
      title: "Transmission",
      desc: "Les formulaires sont transmis au siège pour consolidation.",
    },
    {
      num: "03",
      icon: FileSpreadsheet,
      title: "Traitement Excel",
      desc: "Les redevances sont calculées manuellement, aéroport par aéroport, sous Excel et les erreurs de mouvements sont vérifiées sur le logiciel « Dbase ».",
    },
    {
      num: "04",
      icon: Receipt,
      title: "Facturation",
      desc: "La facture est établie a posteriori, avec un risque d'erreur et de retard.",
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Processus actuel
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Analyse de l&apos;existant<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-3.5">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.num} {...fadeUp(0.14 + idx * 0.09)} className="slide-card p-4 sm:p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#334637]/10 text-[#96583e] grid place-items-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-mono-label text-xs font-bold text-[#57664d]">ÉTAPE {s.num}</span>
              </div>
              <h2 className="text-base font-extrabold text-[#253a2e]">{s.title}</h2>
              <p className="text-xs sm:text-[13px] text-[#4d5d51] leading-relaxed">{s.desc}</p>
            </motion.div>
          );
        })}
      </div>

      <motion.div {...fadeUp(0.5)} className="slide-card-accent p-4 sm:p-5 flex items-start gap-3.5">
        <div className="w-9 h-9 rounded-lg bg-[#96583e] text-white grid place-items-center shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div>
          <div className="font-mono-label text-[11px] uppercase tracking-[0.12em] font-bold text-[#96583e]">Constat</div>
          <p className="text-xs sm:text-sm text-[#253a2e] font-medium leading-relaxed mt-0.5">
            Environnement historiquement basé sur <strong>DBase</strong> et des fichiers <strong>Excel</strong>, sans
            base de données centralisée — chaque aéroport gère ses propres fichiers, sans consolidation automatique.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

/* =========================================================
   SLIDE 13 — Points forts et points faibles
   ========================================================= */
export function Slide13FortsFaibles() {
  const forts = [
    "Personnel expérimenté, maîtrisant bien les règles tarifaires.",
    "Grilles tarifaires officielles bien formalisées.",
    "Processus de collecte (FSA) connu et documenté.",
  ];

  const faibles = [
    "Risques d'erreurs de calcul (tranches tarifaires, taux de change, arrondis).",
    "Traitements longs, consolidation multi-aéroports fastidieuse.",
    "Absence de base de données centralisée.",
    "Aucune traçabilité des modifications ni gestion fine des droits d'accès.",
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Diagnostic de l&apos;existant
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Points forts et points faibles<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <motion.div {...fadeUp(0.16)} className="slide-card p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#3f533e]/15">
            <CheckCircle2 className="w-5 h-5 text-[#334637]" />
            <h2 className="text-lg font-extrabold text-[#334637]">Points forts</h2>
          </div>
          <ul className="space-y-3">
            {forts.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[#253a2e] leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#57664d] mt-1 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div {...fadeUp(0.24)} className="slide-card-accent p-6 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-[#96583e]/20">
            <XCircle className="w-5 h-5 text-[#96583e]" />
            <h2 className="text-lg font-extrabold text-[#96583e]">Points faibles</h2>
          </div>
          <ul className="space-y-3">
            {faibles.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-[#253a2e] leading-relaxed">
                <XCircle className="w-4 h-4 text-[#96583e] mt-1 shrink-0" />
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
   SLIDE 14 — Propositions de solutions (Morph vers Slide 15!)
   ========================================================= */
export function Slide14Solutions() {
  const solutions = [
    {
      num: "Solution 1",
      title: "Amélioration de l'existant",
      cout: "Élevé",
      miseEnOeuvre: "Rapide",
      perso: "Faible",
      chosen: false,
    },
    {
      num: "Solution 2",
      title: "Achat d'un logiciel (ERP)",
      cout: "Élevé",
      miseEnOeuvre: "Prêt à l'emploi",
      perso: "Faible",
      chosen: false,
    },
    {
      num: "Solution 3",
      title: "Développement d'un système dédié",
      cout: "Amorti long terme",
      miseEnOeuvre: "Adaptable",
      perso: "Totale",
      chosen: true,
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Étude comparative
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Propositions de solutions<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
        {solutions.map((s, idx) => (
          <motion.div
            key={s.num}
            layoutId={s.chosen ? "chosen-solution-card" : undefined}
            {...fadeUp(0.15 + idx * 0.1)}
            className={`${s.chosen ? "slide-card-dark ring-2 ring-[#ab694b]" : "slide-card"} p-6 flex flex-col justify-between gap-5`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono-label text-xs uppercase tracking-[0.12em] ${
                    s.chosen ? "text-[#d4dfc3]" : "text-[#57664d]"
                  }`}
                >
                  {s.num}
                </span>
                {s.chosen && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ab694b] text-white font-mono-label text-[10px] font-bold tracking-wider">
                    RETENUE
                  </span>
                )}
              </div>
              <h2 className={`text-xl font-extrabold mt-2 ${s.chosen ? "text-[#fbfaed]" : "text-[#253a2e]"}`}>
                {s.title}
              </h2>
            </div>

            <div className="space-y-3 text-sm">
              {[
                { label: "Coût", val: s.cout },
                { label: "Mise en œuvre", val: s.miseEnOeuvre },
                { label: "Personnalisation", val: s.perso },
              ].map((row) => (
                <div
                  key={row.label}
                  className={`flex items-center justify-between py-2 border-t ${
                    s.chosen ? "border-white/15" : "border-[#3f533e]/15"
                  }`}
                >
                  <span className={s.chosen ? "text-[#d4dfc3]" : "text-[#4d5d51]"}>{row.label}</span>
                  <span className={`font-bold ${s.chosen ? "text-[#fbfaed]" : "text-[#253a2e]"}`}>{row.val}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 15 — Solution retenue (Morph depuis Slide 14!)
   ========================================================= */
export function Slide15SolutionRetenue() {
  const apports = [
    { icon: Zap, title: "Apport 1", text: "Automatisation complète du calcul des redevances" },
    { icon: Shield, title: "Apport 2", text: "Workflow de validation, traçabilité et accès par rôle" },
    { icon: TrendingUp, title: "Apport 3", text: "Pilotage budgétaire (prévisionnel vs réalisé)" },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Décision d&apos;architecture
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Solution retenue<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      {/* Morphing card from Slide 14 */}
      <motion.div
        layoutId="chosen-solution-card"
        className="slide-card-dark p-6 flex flex-col md:flex-row items-start md:items-center gap-5"
      >
        <div className="w-14 h-14 rounded-2xl bg-[#ab694b] text-white grid place-items-center shrink-0">
          <Scale className="w-7 h-7" />
        </div>
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-[#ab694b] text-white font-mono-label text-[10px] font-bold">
              RETENUE
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#fbfaed]">
              Le développement d&apos;un système dédié
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#d4dfc3] leading-relaxed">
            Seul un système sur mesure permet d&apos;intégrer fidèlement les règles tarifaires propres à l&apos;ADEMA :
            notamment la <strong>Décision n°723 ACM/DG</strong> fixant les tarifs en vigueur, qu&apos;un logiciel
            générique ne saurait prendre en compte.
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {apports.map((a, idx) => {
          const Icon = a.icon;
          return (
            <motion.div key={a.title} {...fadeUp(0.22 + idx * 0.09)} className="slide-card p-5 flex flex-col gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#334637]/10 text-[#96583e] grid place-items-center">
                <Icon className="w-5 h-5" />
              </div>
              <span className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#96583e]">{a.title}</span>
              <p className="text-sm font-bold text-[#253a2e] leading-snug">{a.text}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 16 — Méthodologie de gestion du projet
   ========================================================= */
export function Slide16Methodologie() {
  const roles = [
    {
      icon: Handshake,
      role: "Product Owner",
      who: "Encadreur professionnel (ADEMA)",
      desc: "Priorise les besoins métier, valide chaque incrément.",
    },
    {
      icon: Users,
      role: "Scrum Master",
      who: "Encadreur pédagogique (ENI)",
      desc: "Veille au cadre méthodologique, anime les revues.",
    },
    {
      icon: Code2,
      role: "Équipe de développement",
      who: "Étudiante stagiaire",
      desc: "Analyse, conçoit, développe et teste chaque sprint.",
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Conduite du projet
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Méthodologie : AGILE / SCRUM<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <motion.div {...fadeUp(0.14)} className="slide-card-accent p-5">
        <div className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#96583e] font-bold">
          Justification du choix
        </div>
        <p className="text-sm text-[#253a2e] leading-relaxed mt-1">
          Besoins évolutifs, cas particuliers découverts en cours de route (stationnement groupé, avitaillement...) :
          la méthode <strong>AGILE / SCRUM</strong> permet de livrer un incrément fonctionnel à chaque sprint, validé
          avec le métier.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {roles.map((r, idx) => {
          const Icon = r.icon;
          return (
            <motion.div key={r.role} {...fadeUp(0.22 + idx * 0.09)} className="slide-card p-5 flex flex-col gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#334637] text-[#fbfaed] grid place-items-center">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-[#253a2e]">{r.role}</h2>
                <p className="font-mono-label text-[11px] text-[#96583e] mt-0.5">{r.who}</p>
              </div>
              <p className="text-xs sm:text-sm text-[#4d5d51] leading-relaxed">{r.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 17 — Planification : 9 sprints, sur 6 mois de stage
   ========================================================= */
export function Slide17Planification() {
  const releases = [
    {
      icon: Lock,
      tag: "Release 1 · Sprints 1 à 3",
      title: "Sécuriser & référencer",
      items: [
        "Utilisateurs, rôles & authentification",
        "Référentiels : aéroports, aéronefs, clients",
        "Import & gestion des FSA",
      ],
    },
    {
      icon: Receipt,
      tag: "Release 2 · Sprints 4 à 6",
      title: "Calculer & facturer",
      items: [
        "Calcul des redevances & facturation",
        "Déclarations mensuelles",
        "Programmes de vols & prévisions",
      ],
    },
    {
      icon: TrendingUp,
      tag: "Release 3 · Sprints 7 à 9",
      title: "Planifier & piloter",
      items: [
        "Estimations, comparaisons & synthèses IA",
        "Rapports & tableau de bord",
        "Audit, notifications & configuration",
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          18 mai 2026 → 18 novembre 2026
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-6xl mt-1">
          Planification : 9 sprints sur 6 mois<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      {/* Flight Timeline Bar */}
      <motion.div {...fadeUp(0.14)} className="flex items-center gap-3 px-2">
        <span className="font-mono-label text-xs font-bold text-[#334637] whitespace-nowrap">18 MAI 2026</span>
        <div className="relative flex-1 h-2 flex items-center">
          <div className="w-full border-t-2 border-dashed border-[#96583e]/60" />
          <motion.div
            initial={{ left: "0%" }}
            animate={{ left: "50%" }}
            transition={{ duration: 1.2, ease }}
            className="absolute -translate-x-1/2 w-7 h-7 rounded-full bg-[#334637] text-[#fbfaed] grid place-items-center shadow"
          >
            <Plane className="w-3.5 h-3.5 rotate-45" />
          </motion.div>
        </div>
        <span className="font-mono-label text-xs font-bold text-[#96583e] whitespace-nowrap">18 NOV 2026</span>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {releases.map((r, idx) => {
          const Icon = r.icon;
          return (
            <motion.div key={r.tag} {...fadeUp(0.2 + idx * 0.1)} className="slide-card p-5 flex flex-col gap-3.5">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#334637] text-[#fbfaed] grid place-items-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-mono-label text-[10px] uppercase tracking-wider text-[#96583e] font-bold">
                  {r.tag}
                </span>
              </div>
              <h2 className="text-lg font-extrabold text-[#253a2e]">{r.title}</h2>
              <ul className="space-y-2">
                {r.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#4d5d51]">
                    <CheckCircle2 className="w-4 h-4 text-[#57664d] mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 18 — Diagramme de cas d'utilisation global
   ========================================================= */
export function Slide18UseCase() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Modélisation UML
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-3xl sm:text-5xl mt-1">
          Diagramme de cas d&apos;utilisation global<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <motion.div {...fadeUp(0.14)} className="lg:col-span-7 slide-card p-3">
          <UseCaseDiagramSVG />
        </motion.div>

        <div className="lg:col-span-5 flex flex-col gap-3.5">
          <motion.div {...fadeUp(0.22)} className="slide-card p-4 space-y-1.5">
            <h2 className="font-mono-label text-xs uppercase tracking-[0.12em] font-bold text-[#96583e]">
              Saisie, contrôle, validation
            </h2>
            <p className="text-xs sm:text-[13px] text-[#253a2e] leading-relaxed">
              <strong>« Include » : obligatoire.</strong> Tout import de FSA passe par le contrôle des anomalies, puis
              par la soumission. <strong>« Extend » : optionnel.</strong> Le superviseur valide la déclaration ou la
              renvoie pour correction. Opérateur de saisie : programme de vols, FSA, déclarations.
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.3)} className="slide-card p-4 space-y-1.5">
            <h2 className="font-mono-label text-xs uppercase tracking-[0.12em] font-bold text-[#334637]">
              Autres acteurs
            </h2>
            <p className="text-xs sm:text-[13px] text-[#253a2e] leading-relaxed">
              Visiteur, Utilisateur authentifié (abstrait, hérité par tous) ; administrateurs système et référentiel.{" "}
              <strong>Agent de facturation :</strong> émet, encaisse, traite les réclamations.{" "}
              <strong>Représentant client :</strong> consulte, paie, réclame.{" "}
              <strong>Analyste :</strong> rapports, statistiques, estimations.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 19 — Diagramme de classes global
   ========================================================= */
export function Slide19Classes() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Modélisation UML
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-3xl sm:text-5xl mt-1">
          Diagramme de classes global<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
        <motion.div {...fadeUp(0.14)} className="lg:col-span-7 slide-card p-3">
          <ClassDiagramSVG />
        </motion.div>

        <div className="lg:col-span-5 flex flex-col gap-3">
          <motion.div {...fadeUp(0.22)} className="slide-card p-4 space-y-1.5">
            <h2 className="font-mono-label text-xs uppercase tracking-[0.12em] font-bold text-[#334637]">
              Clients, vols, FSA et factures
            </h2>
            <ul className="space-y-1 text-xs text-[#253a2e] leading-relaxed list-disc pl-4">
              <li><strong>Client</strong> se spécialise en Particulier, Compagnie aérienne et Fournisseur (flèche creuse).</li>
              <li><strong>Aéronef → MouvementVol → FSA :</strong> les mouvements sont composés dans la FSA (losange plein).</li>
              <li><strong>Facture</strong> est liée au client et à la FSA (HT, TTC, échéance, statut).</li>
              <li><strong>Utilisateur</strong> reçoit un <strong>Role</strong> qui porte les permissions.</li>
            </ul>
          </motion.div>

          <motion.div {...fadeUp(0.3)} className="slide-card p-4 space-y-1.5">
            <h2 className="font-mono-label text-xs uppercase tracking-[0.12em] font-bold text-[#96583e]">
              Déclarations, aéroports et tarifs
            </h2>
            <ul className="space-y-1 text-xs text-[#253a2e] leading-relaxed list-disc pl-4">
              <li><strong>DéclarationRedevance</strong> (abstraite : mois, année, statut) → Passager, RBFA, Balisage, Avitaillement.</li>
              <li><strong>Avitaillement</strong> est composé de lignes, une par type de carburant (losange plein).</li>
              <li><strong>Aéroport</strong> possède des <strong>Tarifs datés</strong> : le calcul applique le bon tarif.</li>
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   SLIDE 20 — Architecture globale de l'application
   ========================================================= */
export function Slide20Architecture() {
  const layers = [
    {
      icon: Globe,
      name: "Couche Présentation",
      stack: "React 19 + TypeScript · TailwindCSS",
      desc: "Interface web (SPA) consommant l'API en JSON, notifications en temps réel (SSE).",
      link: "HTTPS / JSON",
    },
    {
      icon: Server,
      name: "Couche Métier",
      stack: "Node.js + Express · TypeScript",
      desc: "Contrôleurs, services de calcul et de facturation, middlewares (auth, permissions, audit), génération PDF / Excel, module IA (API Gemini).",
      link: "Mongoose (ODM)",
    },
    {
      icon: Database,
      name: "Couche Données",
      stack: "MongoDB (Mongoose)",
      desc: "27 modèles Mongoose : référentiels, redevances, factures, audit.",
      link: null,
    },
  ];

  const flow = [
    { icon: FileUp, label: "Import / saisie" },
    { icon: CheckCircle2, label: "Soumission & validation" },
    { icon: Cog, label: "Calcul des redevances" },
    { icon: FileText, label: "Facture PDF" },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div>
        <motion.p {...fadeUp(0)} className="slide-eyebrow">
          <span className="slide-eyebrow-rule" />
          Architecture 3-tiers
        </motion.p>
        <motion.h1 {...fadeUp(0.08)} className="slide-title text-4xl sm:text-5xl mt-1">
          Architecture globale de l&apos;application<span className="text-[#ab694b]">.</span>
        </motion.h1>
      </div>

      <div className="flex flex-col gap-2">
        {layers.map((layer, idx) => {
          const Icon = layer.icon;
          return (
            <div key={layer.name} className="flex flex-col items-center">
              <motion.div
                {...fadeUp(0.14 + idx * 0.1)}
                className="w-full slide-card px-5 py-3.5 flex flex-col sm:flex-row sm:items-center gap-3.5"
              >
                <div className="w-10 h-10 rounded-xl bg-[#334637] text-[#fbfaed] grid place-items-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm sm:text-base font-extrabold text-[#253a2e]">{layer.name}</h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#334637]/10 text-[#334637] font-mono-label text-[10px] font-bold">
                      {layer.stack}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#4d5d51] mt-0.5">{layer.desc}</p>
                </div>
              </motion.div>

              {layer.link && (
                <div className="flex items-center gap-2 py-1 text-[#96583e] font-mono-label text-[10px] font-bold">
                  <ArrowDown className="w-3.5 h-3.5" />
                  <span>{layer.link}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Flux type */}
      <motion.div {...fadeUp(0.45)} className="slide-card-dark p-4 flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#d98a64] font-bold">
          Flux type : de la saisie à la facturation
        </span>
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {flow.map((f, i) => {
            const Icon = f.icon;
            return (
              <div key={f.label} className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 text-xs font-semibold text-[#fbfaed]">
                  <Icon className="w-3.5 h-3.5 text-[#d4dfc3]" />
                  {f.label}
                </span>
                {i < flow.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-[#d98a64]" />}
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
