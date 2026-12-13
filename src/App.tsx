import { useMemo, useState } from "react";
import { Activity, ArrowUpRight, ChevronDown, CircleHelp, Command, Gauge, Layers3, Move3D, RotateCcw, Settings2, SlidersHorizontal, Sparkles, Wind, Zap } from "lucide-react";

type Mode = "beginner" | "advanced";

function nacaCoordinates(camber: number, camberPosition: number, thickness: number) {
  const m = camber / 100;
  const p = Math.max(0.05, camberPosition / 10);
  const t = thickness / 100;
  const upper: string[] = [];
  const lower: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = (1 - Math.cos((Math.PI * i) / 80)) / 2;
    const yt = 5 * t * (0.2969 * Math.sqrt(x) - 0.1260 * x - 0.3516 * x ** 2 + 0.2843 * x ** 3 - 0.1015 * x ** 4);
    let yc = 0;
    let dy = 0;
    if (m > 0) {
      if (x < p) {
        yc = (m / p ** 2) * (2 * p * x - x ** 2);
        dy = (2 * m / p ** 2) * (p - x);
      } else {
        yc = (m / (1 - p) ** 2) * ((1 - 2 * p) + 2 * p * x - x ** 2);
        dy = (2 * m / (1 - p) ** 2) * (p - x);
      }
    }
    const theta = Math.atan(dy);
    upper.push(`${(80 + x * 600 - yt * Math.sin(theta) * 600).toFixed(2)},${(180 - (yc + yt * Math.cos(theta)) * 600).toFixed(2)}`);
    lower.push(`${(80 + x * 600 + yt * Math.sin(theta) * 600).toFixed(2)},${(180 - (yc - yt * Math.cos(theta)) * 600).toFixed(2)}`);
  }
  return { upper, lower, path: `M ${upper.join(" L ")} L ${lower.reverse().join(" L ")} Z` };
}

function App() {
  const [mode, setMode] = useState<Mode>("beginner");
  const [camber, setCamber] = useState(2);
  const [camberPosition, setCamberPosition] = useState(4);
  const [thickness, setThickness] = useState(12);
  const [chord, setChord] = useState(1.2);
  const [angle, setAngle] = useState(4);
  const [speed, setSpeed] = useState(30);
  const [tab, setTab] = useState<"Geometry" | "Airflow" | "Analysis">("Geometry");
  const [showGrid, setShowGrid] = useState(true);

  const profile = useMemo(() => nacaCoordinates(camber, camberPosition, thickness), [camber, camberPosition, thickness]);
  const code = `${Math.round(camber)}${Math.round(camberPosition)}${String(Math.round(thickness)).padStart(2, "0")}`;
  const alpha = angle + camber * 0.55;
  const cl = Math.max(-1.1, Math.min(1.35, 0.105 * alpha));
  const cd = 0.008 + 0.012 * cl ** 2 + thickness * 0.00012;
  const ratio = cl / cd;
  const flowLines = useMemo(() => Array.from({ length: 7 }, (_, i) => {
    const upper = i < 3;
    const y = upper ? 72 + i * 29 : 220 + (i - 3) * 29;
    const deflection = Math.max(-18, Math.min(30, angle * 1.35 + camber * 0.8));
    const bend = upper ? -deflection : deflection;
    return `M 12 ${y} C 190 ${y + bend * 0.15}, 250 ${y + bend}, 380 ${y + bend} S 590 ${y + bend * 0.2}, 748 ${y + bend * 0.1}`;
  }), [angle, camber]);
  const reset = () => { setCamber(2); setCamberPosition(4); setThickness(12); setChord(1.2); setAngle(4); setSpeed(30); };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand"><div className="brand-mark"><Wind size={19} /></div><div><strong>AirOracle</strong><span>ENGINEERING WORKSPACE</span></div></div>
        <div className="top-center"><span className="project-dot" /> Untitled design <ChevronDown size={14} /></div>
        <div className="top-actions"><span className="save-state"><span /> Local project</span><button className="icon-button" title="Help"><CircleHelp size={17} /></button><div className="avatar">A</div></div>
      </header>

      <div className="workspace">
        <aside className="rail">
          <div className="rail-active"><Layers3 size={19} /></div><div><Activity size={19} /></div><div><Gauge size={19} /></div><div><Settings2 size={19} /></div>
          <div className="rail-bottom"><CircleHelp size={18} /></div>
        </aside>

        <main className="main-area">
          <div className="page-heading">
            <div><div className="eyebrow">DESIGN STUDIO <span>/</span> AIRC﻿AD</div><h1>Airfoil workspace</h1><p>Shape your section. Explore how geometry influences aerodynamic behaviour.</p></div>
            <div className="mode-switch"><button className={mode === "beginner" ? "selected" : ""} onClick={() => setMode("beginner")}><Sparkles size={14} /> Beginner</button><button className={mode === "advanced" ? "selected" : ""} onClick={() => setMode("advanced")}><Command size={14} /> Advanced</button></div>
          </div>

          <section className="design-layout">
            <div className="viewport-panel">
              <div className="panel-toolbar"><div className="view-label"><span className="live-dot" /> 2D SECTION VIEW <span className="separator">/</span> NACA {code}</div><div className="view-tools"><button onClick={() => setShowGrid(!showGrid)} className={showGrid ? "tool-on" : ""}><SlidersHorizontal size={15} /></button><button onClick={reset} title="Reset design"><RotateCcw size={15} /></button><button><Move3D size={15} /></button></div></div>
              <div className={`airfoil-canvas ${showGrid ? "grid-on" : ""}`}>
                <div className="axis-label axis-x">CHORD AXIS <span>→</span></div><div className="axis-label axis-y">SECTION PROFILE</div>
                <svg viewBox="0 0 760 360" role="img" aria-label={`NACA ${code} airfoil cross-section`} className="airfoil-svg">
                  <defs><linearGradient id="foilFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#65d8c0" stopOpacity=".32"/><stop offset="100%" stopColor="#65d8c0" stopOpacity=".04"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
                  <line x1="35" y1="180" x2="725" y2="180" className="axis-line" />
                  <line x1="80" y1="25" x2="80" y2="330" className="axis-line faint" />
                  <path d={profile.path} fill="url(#foilFill)" stroke="#70dfc7" strokeWidth="2.3" strokeLinejoin="round" filter="url(#glow)" />
                  <line x1="80" y1="180" x2="680" y2="180" className="chord-line" />
                  <circle cx="80" cy="180" r="3.5" fill="#70dfc7"/><circle cx="680" cy="180" r="3.5" fill="#70dfc7"/>
                  <text x="80" y="205" className="svg-label">LE</text><text x="680" y="205" className="svg-label" textAnchor="end">TE</text>
                  <text x="380" y="155" className="svg-dimension" textAnchor="middle">CHORD · {chord.toFixed(2)} m</text>
                  {Array.from({length: 9}, (_, i) => <line key={i} x1={80 + i * 75} y1="174" x2={80 + i * 75} y2="186" className="tick" />)}
                </svg>
                <div className="canvas-legend"><span><i className="legend-foil" /> Airfoil surface</span><span><i className="legend-axis" /> Chord line</span></div>
                <div className="canvas-coords">X: 0.00 · Y: 0.00 <span>MM</span></div>
              </div>
              <div className="viewport-footer"><div><span className="footer-key">PROFILE</span><strong>NACA {code}</strong></div><div><span className="footer-key">CHORD</span><strong>{chord.toFixed(2)} m</strong></div><div><span className="footer-key">MAX THICKNESS</span><strong>{thickness}%</strong></div><button className="text-button" onClick={reset}><RotateCcw size={13} /> Reset parameters</button></div>
            </div>

            <aside className="controls-panel">
              <div className="controls-heading"><div><span className="eyebrow">PARAMETERS</span><h2>Geometry</h2></div><button className="icon-button"><Settings2 size={17} /></button></div>
              <div className="control-section"><div className="section-title"><span>Airfoil profile</span><span className="pill">NACA 4-digit</span></div><div className="profile-code"><div><span>PROFILE CODE</span><strong>{code}</strong></div><div className="profile-mini"><svg viewBox="0 0 100 34"><path d={profile.path.replaceAll(/([\d.]+),([\d.]+)/g, (_, x, y) => `${(Number(x)-80)/6+4},${(Number(y)-150)/5+16}`)} /></svg></div></div></div>
              <div className="control-section"><div className="control-label"><label htmlFor="camber">Maximum camber</label><strong>{camber.toFixed(1)}%</strong></div><input id="camber" type="range" min="0" max="6" step=".5" value={camber} onChange={e => setCamber(Number(e.target.value))}/><div className="range-ends"><span>0%</span><span>6%</span></div></div>
              {mode === "advanced" && <div className="control-section"><div className="control-label"><label htmlFor="position">Camber position</label><strong>{camberPosition}/10</strong></div><input id="position" type="range" min="2" max="8" step="1" value={camberPosition} onChange={e => setCamberPosition(Number(e.target.value))}/><div className="range-ends"><span>20% chord</span><span>80% chord</span></div></div>}
              <div className="control-section"><div className="control-label"><label htmlFor="thickness">Maximum thickness</label><strong>{thickness.toFixed(1)}%</strong></div><input id="thickness" type="range" min="6" max="21" step=".5" value={thickness} onChange={e => setThickness(Number(e.target.value))}/><div className="range-ends"><span>6%</span><span>21%</span></div></div>
              <div className="control-section"><div className="control-label"><label htmlFor="chord">Chord length</label><strong>{chord.toFixed(2)} m</strong></div><input id="chord" type="range" min=".3" max="3" step=".05" value={chord} onChange={e => setChord(Number(e.target.value))}/><div className="range-ends"><span>0.3 m</span><span>3.0 m</span></div></div>
              {mode === "advanced" && <div className="advanced-note"><Zap size={14}/> Parametric geometry · Live preview</div>}
              <button className="primary-button" onClick={() => setTab(tab === "Geometry" ? "Airflow" : tab === "Airflow" ? "Analysis" : "Geometry")}><span>{tab === "Geometry" ? "Explore airflow" : tab === "Airflow" ? "View estimates" : "Back to geometry"}</span><ArrowUpRight size={16}/></button>
            </aside>
          </section>

          <section className="analysis-section">
            <div className="analysis-heading"><div><span className="eyebrow">AERODYNAMIC EXPLORER</span><h2>{tab === "Geometry" ? "Operating conditions" : tab === "Airflow" ? "Conceptual airflow preview" : "Preliminary estimates"}</h2></div><span className={tab === "Airflow" ? "beta-tag" : "estimate-tag"}>{tab === "Airflow" ? "BETA · UNDER DEVELOPMENT" : <><span/> EDUCATIONAL ESTIMATE</>}</span></div>
            {tab === "Geometry" ? <div className="conditions-grid"><div className="condition-card"><div className="condition-top"><span>ANGLE OF ATTACK</span><ArrowUpRight size={14}/></div><div className="condition-value">{angle}°</div><input aria-label="Angle of attack" type="range" min="-4" max="14" step="1" value={angle} onChange={e => setAngle(Number(e.target.value))}/><div className="range-ends"><span>-4°</span><span>14°</span></div></div><div className="condition-card"><div className="condition-top"><span>FREESTREAM SPEED</span><Wind size={14}/></div><div className="condition-value">{speed} <small>m/s</small></div><input aria-label="Freestream speed" type="range" min="5" max="100" step="1" value={speed} onChange={e => setSpeed(Number(e.target.value))}/><div className="range-ends"><span>5 m/s</span><span>100 m/s</span></div></div><div className="condition-card info-card"><div className="condition-top"><span>ANALYSIS STATUS</span><span className="status-chip">PREVIEW</span></div><div className="info-value"><Activity size={17}/> Ready to explore</div><p>Change the operating conditions to see how the simplified model responds.</p></div></div> : tab === "Airflow" ? <div className="airflow-card"><div className="airflow-toolbar"><span><i className="flow-legend"/> CONCEPTUAL STREAMLINES</span><span>α {angle}° · {speed} m/s</span></div><svg className="airflow-svg" viewBox="0 0 760 360" role="img" aria-label="Illustrative airflow streamlines around the current airfoil shape"><defs><marker id="flowArrow" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 L6 3 L0 6" fill="none" stroke="#70dfc7" strokeWidth="1"/></marker></defs>{flowLines.map((d, i) => <path key={i} d={d} className="flow-line" markerEnd="url(#flowArrow)" style={{ animationDelay: `${i * -0.35}s` }} />)}<path d={profile.path} fill="#14232a" stroke="#70dfc7" strokeWidth="2.5" strokeLinejoin="round"/><line x1="80" y1="180" x2="680" y2="180" className="flow-chord"/><text x="25" y="30" className="flow-label">FREESTREAM →</text><text x="735" y="340" textAnchor="end" className="flow-label">ILLUSTRATIVE · NOT SOLVER DATA</text></svg><p className="flow-note">This animated preview is a conceptual illustration only. Streamlines are not calculated from fluid equations and do not predict real flow separation, pressure, lift, drag, or stall.</p></div> : <div className="results-grid"><div className="result-card"><span>EST. LIFT COEFFICIENT</span><strong>{cl.toFixed(3)}</strong><small>CL · dimensionless</small></div><div className="result-card"><span>EST. DRAG COEFFICIENT</span><strong>{cd.toFixed(4)}</strong><small>CD · dimensionless</small></div><div className="result-card"><span>EST. L/D RATIO</span><strong>{ratio.toFixed(1)}</strong><small>Lift-to-drag · estimated</small></div></div>}
            <p className="disclaimer">{tab === "Airflow" ? "AirFlow Beta: conceptual animation only. Solver-backed aerodynamic visualization is planned; this is not CFD or a flight-performance tool." : "These are illustrative, low-order estimates for learning—not XFOIL or CFD results, not validated performance predictions, and not suitable for flight-critical design."}</p>
          </section>
          <footer className="workspace-footer"><span>AirOracle <b>0.1.0</b> · Prototype</span><span>ENGINEERING BEYOND LIMITS <span className="footer-sep">·</span> AUTOMAGIKA INDUSTRIES</span></footer>
        </main>
      </div>
    </div>
  );
}

export default App;