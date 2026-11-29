import { useCallback, useEffect, useId, useRef, useState } from "react";
import type { CSSProperties } from "react";
import aircraft from "./assets/aircraft.webp?inline";

const acknowledgments = [
  {
    name: "Pr HAJALALAINA Aimé Richard",
    role: "Président de l'Université de Fianarantsoa",
  },
  {
    name: "Pr. MAHATODY Thomas",
    role: "Directeur de l'École Nationale d'Informatique",
  },
  {
    name: "M. JOSEFA RAZANAKOLONA Rado Nirina",
    role: "Encadreur professionnel, ADEMA",
  },
  {
    name: "M. RALAIVAO Jean Christian",
    role: "Responsable de la Mention Informatique",
  },
  {
    name: "Mme RATIANANTITRA Volatiana Marielle",
    role: "Responsable du parcours ILSI",
  },
  {
    name: "M. ANDRIANIAINA Jean Germain",
    role: "Directeur Général de l'ADEMA",
  },
];

const iconPaths = {
  plane:
    "M17 3c1.3-1.3 3.1-1.4 3.8-.7.7.7.6 2.5-.7 3.8l-4.5 4.5 1.8 7.4-1.7 1.7-3.4-5.9-3.6 3.6.1 2.9-1.4 1.4-1.6-3.5-3.5-1.6 1.4-1.4 2.9.1 3.6-3.6-5.9-3.4 1.7-1.7 7.4 1.8L17 3Z",
  replay: "M3 11a9 9 0 1 1 2.55 6.32M3 5v6h6",
  expand: "M9 4H4v5m11-5h5v5m0 6v5h-5M4 15v5h5",
  collapse: "M4 9h5V4m11 5h-5V4m0 16v-5h5M9 20v-5H4",
  bearing: "M21 3 3 10l7.5 3.5L14 21l7-18Z",
  pin: "M20 10c0 5-8 10-8 10s-8-5-8-10a8 8 0 1 1 16 0Z M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
};

function Icon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

const trajectory =
  "M54 284C71 330 165 348 273 312C388 275 521 188 555 118C565 97 563 74 549 62";

function FlightArtwork() {
  const flightMask = useId();

  return (
    <div className="flight-art" aria-hidden="true">
      <svg className="flight-chart" viewBox="0 0 620 380" fill="none">
        <defs>
          <mask id={flightMask} x="0" y="0" width="620" height="380" maskUnits="userSpaceOnUse">
            <path
              className="track-reveal"
              d={trajectory}
              pathLength="1"
              stroke="white"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </mask>
        </defs>

        <g className="radar-grid">
          <circle cx="325" cy="188" r="158" />
          <circle cx="325" cy="188" r="122" strokeDasharray="2 5" />
          <circle cx="325" cy="188" r="84" />
          <circle cx="325" cy="188" r="43" />
          <path d="M151 188h348M325 15v346" strokeDasharray="3 5" />
          <path d="M320 30h10m-5-5v10m-5 311h10m-5-5v10M162 188h10m-5-5v10m311-5h10m-5-5v10" />
          <path d="M57 73V55h18m501 18V55h-18M57 307v18h18m501-18v18h-18" />
          <path d="M102 110v14m-7-7h14m412 180v14m-7-7h14M213 52v10m-5-5h10" />
          <g transform="translate(536 263)">
            <circle r="16" />
            <path d="M0-13 3-3l10 3L3 3 0 13-3 3-13 0-3-3 0-13Z" />
            <path d="M0-9v9h8" />
          </g>
        </g>

        <path className="flight-track" d={trajectory} mask={`url(#${flightMask})`} />
        <g className="waypoint waypoint-start" transform="translate(54 284)">
          <circle r="6" />
          <circle className="waypoint-center" r="2" />
        </g>
        <g className="waypoint waypoint-end" transform="translate(549 62)">
          <circle className="waypoint-pulse" r="8" />
          <circle r="7" />
          <circle className="waypoint-center" r="2.6" />
        </g>
      </svg>

      <div className="aircraft-enter">
        <img className="aircraft" src={aircraft} alt="" width="1200" height="589" fetchPriority="high" draggable={false} />
      </div>
    </div>
  );
}

export default function App() {
  const slide = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(0);
  const [nativeFullscreen, setNativeFullscreen] = useState(false);
  const [presentationMode, setPresentationMode] = useState(false);

  const replay = useCallback(() => setPlay((value) => value + 1), []);

  const toggleFullscreen = useCallback(async () => {
    const element = slide.current;
    if (!element) return;

    if (document.fullscreenElement === element) {
      await document.exitFullscreen();
      return;
    }

    if (presentationMode) {
      setPresentationMode(false);
      return;
    }

    if (document.fullscreenEnabled && element.requestFullscreen) {
      try {
        await element.requestFullscreen();
        return;
      } catch {
        // Embedded and mobile browsers may block native fullscreen.
      }
    }

    setPresentationMode(true);
  }, [presentationMode]);

  useEffect(() => {
    const onFullscreenChange = () => setNativeFullscreen(document.fullscreenElement === slide.current);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || event.defaultPrevented) return;
      if (event.key.toLowerCase() === "r") replay();
      if (event.key.toLowerCase() === "f") void toggleFullscreen();
      if (event.key === "Escape") setPresentationMode(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [replay, toggleFullscreen]);

  const fullscreenLabel = nativeFullscreen
    ? "Quitter le plein écran"
    : presentationMode
      ? "Quitter le mode présentation"
      : "Plein écran";

  return (
    <div className="slide" data-presentation={presentationMode} ref={slide}>
      <div className="slide-shell">
        <header className="topbar">
          <div className="flight-brand">
            <div className="flight-brand-icon"><Icon name="plane" /></div>
            <div className="flight-brand-copy">
              <span className="flight-brand-name">Carnet de vol</span>
              <span className="flight-brand-caption">Soutenance de fin d&apos;études</span>
            </div>
          </div>

          <div className="slide-controls" role="group" aria-label="Commandes de la diapositive">
            <button
              type="button"
              className="control control-replay"
              onClick={replay}
              aria-label="Rejouer les animations"
              aria-keyshortcuts="R"
              title="Rejouer les animations (R)"
            >
              <Icon name="replay" />
              <span>Rejouer</span>
            </button>
            <button
              type="button"
              className="control control-fullscreen"
              onClick={toggleFullscreen}
              aria-label={fullscreenLabel}
              aria-keyshortcuts="F"
              title={`${fullscreenLabel} (F)`}
            >
              <Icon name={nativeFullscreen || presentationMode ? "collapse" : "expand"} />
              <span>{nativeFullscreen || presentationMode ? "Quitter" : "Plein écran"}</span>
            </button>
          </div>
        </header>

        <main className="slide-main" key={play}>
          <section className="intro" aria-labelledby="slide-title">
            <div className="intro-copy">
              <p className="eyebrow intro-eyebrow"><span />Dernière escale</p>
              <div className="title-window">
                <h1 id="slide-title">Remerciements<span aria-hidden="true">.</span></h1>
              </div>
              <p className="intro-lede">À celles et ceux qui ont rendu ce voyage possible.</p>
            </div>
            <FlightArtwork />
          </section>

          <section className="acknowledgments" aria-labelledby="acknowledgments-title">
            <div className="section-heading">
              <Icon name="bearing" />
              <h2 id="acknowledgments-title" className="eyebrow">Avec toute ma gratitude</h2>
            </div>
            <ol className="credit-list" role="list">
              {acknowledgments.map(({ name, role }, index) => (
                <li className="credit" key={name} style={{ "--order": index } as CSSProperties}>
                  <span className="credit-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div className="credit-copy">
                    <p className="credit-name">{name}</p>
                    <p className="credit-role">{role}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </main>

        <footer className="slide-footer">
          <div className="footer-location"><Icon name="pin" /><span>Fianarantsoa, Madagascar</span></div>
          <div className="folio"><span>Diapositive</span><strong>01 / 01</strong></div>
        </footer>
      </div>
    </div>
  );
}