import { LogoMark } from "@/components/ui/Logo";
import { siteConfig } from "@/siteConfig";

/**
 * First-visit preloader: logo plus a temperature sweep, about 1.3 seconds.
 * Pure CSS (see the <style> below) so it never waits on JavaScript and
 * never blocks the page underneath from rendering. A tiny inline script in
 * the layout skips it on later page loads in the same session.
 */
export function Preloader() {
  return (
    <div className="preloader on-dark" aria-hidden="true">
      <style>{css}</style>
      <div className="preloader-inner">
        <LogoMark size={54} />
        <div className="preloader-num font-display" />
        <div className="preloader-bar"><span /></div>
        <p className="eyebrow preloader-label">{siteConfig.name}</p>
      </div>
    </div>
  );
}

const css = `
@property --deg { syntax: "<integer>"; initial-value: 72; inherits: false; }
.preloader { position: fixed; inset: 0; z-index: 400; display: grid; place-items: center; background: var(--navy-950); color: var(--paper-100);
  animation: pre-out .7s var(--ease-in-out) 1.05s forwards; }
.preloader-inner { display: flex; flex-direction: column; align-items: center; gap: 18px; animation: pre-fade .35s ease 1.0s forwards; }
.preloader-num { font-size: 4.2rem; line-height: 1; letter-spacing: -0.04em; animation: pre-deg .95s cubic-bezier(.3,0,.2,1) both; counter-reset: deg var(--deg); font-variant-numeric: tabular-nums; }
.preloader-num::after { content: counter(deg) "°"; }
.preloader-bar { width: 180px; height: 2px; background: color-mix(in srgb, var(--paper-100) 14%, transparent); overflow: hidden; border-radius: 2px; }
.preloader-bar span { display: block; height: 100%; transform-origin: left; background: linear-gradient(90deg, var(--ice-500), var(--pearl) 50%, var(--ember-500)); animation: pre-bar .95s cubic-bezier(.3,0,.2,1) both; }
.preloader-label { opacity: .6; }
@keyframes pre-deg { from { --deg: 58; } to { --deg: 72; } }
@keyframes pre-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes pre-fade { to { opacity: 0; transform: translateY(-12px); } }
@keyframes pre-out { to { clip-path: inset(0 0 100% 0); visibility: hidden; } }
html[data-intro="skip"] .preloader { display: none; }
@media (prefers-reduced-motion: reduce) { .preloader { display: none; } }
`;
