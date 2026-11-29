<script setup lang="ts">
import { ref } from "vue";
import { useSeo } from "@/composables/useSeo";
import AuthDialog from "@/components/AuthDialog.vue";

useSeo({ title: "SRVJ | Free online diagram editor and whiteboard", path: "/" });

const authOpen = ref(false);
</script>

<template>
  <div class="landing">
    <header class="header">
      <a class="brand" href="#top" aria-label="SRVJ home">
        <svg class="brand-mark" viewBox="0 0 30 30" aria-hidden="true">
          <path d="M7 7h16L9 23h14" fill="none" stroke="var(--muted)" stroke-width="2" />
          <circle cx="7" cy="7" r="5" fill="var(--amber)" />
          <circle cx="23" cy="23" r="5" fill="var(--teal)" />
        </svg>
        <span>SRVJ</span>
      </a>
      <nav class="nav" aria-label="Main navigation">
        <a class="nav-anchor" href="#features">Features</a>
        <a class="nav-anchor" href="#usecases">Use cases</a>
        <button class="nav-link" type="button" @click="authOpen = true">Sign in</button>
        <button class="button button-light button-small" type="button" @click="authOpen = true">Get started</button>
      </nav>
    </header>

    <main>
      <section id="top" class="hero" aria-labelledby="hero-title">
        <h1 id="hero-title">The diagram editor that works the way you think</h1>
        <div class="hero-intro">
          <p>Flowcharts, ERDs, mind maps and sticky notes on one infinite canvas. Open it in your browser and start drawing.</p>
          <RouterLink class="button button-coral" to="/free">Start drawing</RouterLink>
        </div>

        <div class="editor-window" role="img" aria-label="A release flow from Idea through Viable? and Build it to Ship, with two sticky notes and live cursors for Sara and Omar">
          <div class="editor-titlebar">
            <span>Product launch / Release flow</span>
            <div class="editor-actions"><div class="avatars"><span class="avatar sara-avatar">S</span><span class="avatar omar-avatar">O</span></div><span class="share-chip">Share</span></div>
          </div>
          <div class="editor-body">
            <aside class="tool-rail" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="m5 3 14 12-7 1-3 5z" fill="var(--amber)" stroke="var(--amber)"/></svg>
              <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/></svg>
              <svg viewBox="0 0 24 24"><path d="M3 12h17m-6-6 6 6-6 6"/></svg>
              <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18"/><path d="M3 9h18M3 15h18M9 3v18"/></svg>
              <span>T</span>
            </aside>
            <div class="mock-canvas">
              <svg class="flow-svg" viewBox="0 0 940 440" aria-hidden="true">
                <defs><marker id="arrowhead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 8 4 0 8z" fill="var(--muted)"/></marker></defs>
                <g class="connectors" marker-end="url(#arrowhead)">
                  <path d="M170 244h85M425 244h85M650 244h85"/><path d="M340 300v84H110v-84"/>
                </g>
                <g class="note note-amber" transform="rotate(-3 105 65)"><rect x="20" y="22" width="170" height="90" rx="5"/><text x="40" y="60">Don’t forget</text><text x="40" y="88">the demo!</text></g>
                <g class="note note-coral" transform="rotate(3 820 65)"><rect x="735" y="24" width="170" height="80" rx="5"/><text x="755" y="70">+ pricing page</text></g>
                <g class="node node-idea"><rect x="50" y="216" width="120" height="56" rx="28"/><text x="110" y="251">Idea</text></g>
                <g class="node node-decision"><path d="m340 190 85 54-85 56-85-56z"/><text x="340" y="251">Viable?</text></g>
                <g class="node node-build"><rect x="510" y="212" width="140" height="64" rx="10"/><text x="580" y="251">Build it</text></g>
                <g class="node node-ship"><rect x="735" y="216" width="130" height="56" rx="28"/><text x="800" y="251">Ship</text></g>
                <text class="edge-label" x="442" y="235">yes</text><text class="edge-label" x="347" y="357">no</text>
                <g class="cursor sara-cursor"><path d="m0 0 16 20-8 1-4 8z"/><rect x="12" y="25" width="54" height="24" rx="12"/><text x="39" y="42">Sara</text></g>
                <g class="cursor omar-cursor"><path d="m0 0 16 20-8 1-4 8z"/><rect x="12" y="25" width="58" height="24" rx="12"/><text x="41" y="42">Omar</text></g>
              </svg>
            </div>
          </div>
          <div class="editor-status">100%</div>
        </div>
      </section>

      <section id="features" class="features" aria-labelledby="features-title">
        <div class="container">
          <div class="section-heading feature-heading"><h2 id="features-title">Six tools that feel like one</h2><p>Flowcharts, sketches, sticky notes and tables live side by side. No switching apps, no exporting between them.</p></div>
          <div class="feature-list">
            <article class="feature-row"><svg viewBox="0 0 40 40" aria-hidden="true"><g fill="none" stroke="var(--amber)" stroke-width="2.5"><path d="M4 5h13v12H4zM23 23h13v12H23zM17 11h7v18h-1"/></g></svg><h3>Flowcharts and diagrams</h3><p>Shapes, smart connectors and crow's-foot ERD tables in a Draw.io-style editor.</p></article>
            <article class="feature-row"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="m5 9 29-3 2 26-29 3z" fill="none" stroke="var(--teal)" stroke-width="2.5"/></svg><h3>Hand-drawn sketch mode</h3><p>Switch on an Excalidraw-style rough look for whiteboard-flavoured diagrams in one click.</p></article>
            <article class="feature-row"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 5h28v30H6z" fill="var(--coral)"/><path d="M25 35V25h9" fill="var(--ground)" opacity=".28"/></svg><h3>Sticky notes and text</h3><p>Miro-style sticky notes and free text, with colour, fill, stroke and opacity controls.</p></article>
            <article class="feature-row"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M3 10h14l4 5h16v20H3z" fill="none" stroke="var(--lilac)" stroke-width="2.5"/></svg><h3>Projects and diagrams</h3><p>Organise your work into projects, each holding the diagrams you need.</p></article>
            <article class="feature-row"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M11 29H8a6 6 0 0 1 0-12 10 10 0 0 1 19-2 7 7 0 0 1 2 14H11Z" fill="none" stroke="var(--amber)" stroke-width="2.5"/><path d="m15 23 4 4 7-8" fill="none" stroke="var(--teal)" stroke-width="2.5"/></svg><h3>Saved to your account</h3><p>Sign in to keep projects in sync across your devices, backed up automatically.</p></article>
            <article class="feature-row"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="15" cy="20" r="9" fill="none" stroke="var(--coral)" stroke-width="2.5"/><circle cx="25" cy="20" r="9" fill="none" stroke="var(--teal)" stroke-width="2.5"/></svg><h3>Share a link</h3><p>Hand a teammate a room link and work on the same canvas together.</p></article>
          </div>
        </div>
      </section>

      <section id="usecases" class="usecases container" aria-labelledby="usecases-title">
        <h2 id="usecases-title">One canvas, endless uses</h2>
        <div class="usecase-grid">
          <article class="usecase-card wide"><svg viewBox="0 0 600 145" aria-hidden="true"><path d="M126 73h45m134 0h60m142 0h38"/><rect x="12" y="48" width="114" height="50" rx="25" class="stroke-lilac"/><path d="m238 32 68 41-68 41-68-41z" class="stroke-amber"/><rect x="365" y="43" width="142" height="60" rx="10" class="stroke-teal"/><circle cx="558" cy="73" r="19" class="fill-coral"/></svg><h3>Map any process, end to end</h3><p>Drop shapes, snap smart connectors between them, and keep the layout tidy as it grows. Decision diamonds, swimlanes and crow's-foot ERD tables are included.</p></article>
          <article class="usecase-card narrow"><svg viewBox="0 0 300 145" aria-hidden="true"><rect x="24" y="31" width="82" height="82" rx="6" class="fill-amber" transform="rotate(-5 65 72)"/><rect x="110" y="45" width="82" height="82" rx="6" class="fill-coral" transform="rotate(4 151 86)"/><rect x="198" y="26" width="82" height="82" rx="6" class="fill-teal" transform="rotate(-3 239 67)"/></svg><h3>Think out loud with your team</h3><p>Sticky notes, free text and live cursors on a canvas that never runs out of room.</p></article>
          <article class="usecase-card narrow"><svg viewBox="0 0 300 145" aria-hidden="true"><g fill="none" stroke-width="4"><rect x="18" y="12" width="105" height="120" stroke="var(--lilac)"/><path d="M18 42h105M18 72h105M18 102h105" stroke="var(--lilac)"/><rect x="177" y="12" width="105" height="120" stroke="var(--teal)"/><path d="M177 42h105M177 72h105M177 102h105" stroke="var(--teal)"/><path d="M177 72h-27m0 0 12-12m-12 12 12 12m-12-12-12-12m12 12-12 12" stroke="var(--muted)"/></g></svg><h3>Design your database</h3><p>Crow's-foot ERD tables with connectors that stay attached when you move things around.</p></article>
          <article class="usecase-card wide"><svg viewBox="0 0 600 145" aria-hidden="true"><g fill="none" stroke="var(--muted)" stroke-width="3"><path d="M295 72 145 34m150 38L145 111m160-39 150-38m-150 38 150 39M55 34H25m0 0-18-8m18 8-18 8"/></g><rect x="248" y="48" width="104" height="48" rx="24" class="fill-amber"/><rect x="83" y="13" width="124" height="42" rx="21" class="stroke-teal"/><rect x="83" y="90" width="124" height="42" rx="21" class="stroke-lilac"/><rect x="393" y="13" width="124" height="42" rx="21" class="stroke-coral"/><rect x="393" y="90" width="124" height="42" rx="21" class="stroke-amber"/></svg><h3>Branch out from one idea</h3><p>Start with a single node and grow the mind map in any direction.</p></article>
        </div>
      </section>

      <section class="closing" aria-labelledby="closing-title"><div class="container closing-inner"><h2 id="closing-title">Open the canvas. Start thinking.</h2><p>No limits. Your next diagram is one click away.</p><RouterLink class="button button-coral closing-button" to="/free">Start drawing, it's free</RouterLink></div></section>
    </main>

    <footer class="footer"><div class="container footer-grid">
      <div class="footer-brand"><a class="brand" href="#top" aria-label="SRVJ home"><svg class="brand-mark" viewBox="0 0 30 30" aria-hidden="true"><path d="M7 7h16L9 23h14" fill="none" stroke="var(--muted)" stroke-width="2"/><circle cx="7" cy="7" r="5" fill="var(--amber)"/><circle cx="23" cy="23" r="5" fill="var(--teal)"/></svg><span>SRVJ</span></a><p>The free, browser-based diagram editor and whiteboard.</p></div>
      <div><h3 class="footer-label">Product</h3><a class="footer-link" href="#features">Features</a><a class="footer-link" href="#usecases">Use cases</a></div>
      <div><h3 class="footer-label">Account</h3><button class="footer-link" type="button" @click="authOpen = true">Sign in</button><button class="footer-link" type="button" @click="authOpen = true">Get started</button></div>
      <p class="legal">© 2026 SRVJ. Free online diagram editor and whiteboard, by elrefai.<br />Built for people who think out loud.</p>
    </div></footer>

    <AuthDialog :open="authOpen" @close="authOpen = false" />
  </div>
</template>

<style scoped>
.landing {
  --ground: #141935; --panel: #1A2048; --panel-raised: #1D2450; --chip: #2A2F6B;
  --line: #3A4380; --grid-dot: #2B3470; --text: #F1F3FF; --muted: #A9B1D9;
  --coral: #FF7A6B; --teal: #3DD6C6; --amber: #FFC857; --lilac: #A78BFA;
  min-height: 100vh; background: var(--ground); color: var(--text);
  font-family: 'Instrument Sans', system-ui, sans-serif; -webkit-font-smoothing: antialiased;
}
.container { width: min(100%, 1304px); margin-inline: auto; padding-inline: 32px; }
.header { max-width: 1304px; margin: auto; padding: 26px 32px; display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; }
.brand { display: inline-flex; align-items: center; gap: 8px; color: var(--text); text-decoration: none; font: 400 30px/1 'Instrument Serif', serif; letter-spacing: -.02em; }
.brand-mark { width: 30px; height: 30px; flex: none; }
.nav { display: flex; align-items: center; gap: 28px; }
.nav-anchor, .nav-link { min-height: 40px; display: inline-flex; align-items: center; color: var(--muted); font: 500 17px/1.3 'Instrument Sans', sans-serif; text-decoration: none; }
.nav-link { border: 0; padding: 0; background: none; cursor: pointer; }
.nav-anchor:hover, .nav-link:hover, .footer-link:hover { color: var(--amber); }
.button { min-height: 56px; display: inline-flex; align-items: center; justify-content: center; padding: 16px 30px; border-radius: 12px; color: var(--ground); font: 600 19px/1.2 'Instrument Sans', sans-serif; text-decoration: none; }
.button-coral { background: var(--coral); }
.button-coral:hover { background: var(--amber); }
.button-light { background: var(--text); }
.button-light:hover { background: var(--amber); }
.button-small { min-height: 52px; padding: 11px 22px; border-radius: 10px; font-size: 17px; }
.hero { max-width: 1304px; margin: auto; padding: 64px 32px 96px; scroll-margin-top: 24px; }
h1, h2, .usecase-card h3, .feature-row h3 { font-family: 'Instrument Serif', serif; font-weight: 400; letter-spacing: -.02em; }
h1 { max-width: 11em; margin: 0; font-size: clamp(52px, 8.6vw, 124px); line-height: .96; letter-spacing: -.025em; }
.hero-intro { margin-top: 32px; display: flex; align-items: center; gap: 32px; flex-wrap: wrap; }
.hero-intro p { max-width: 30em; margin: 0; color: var(--muted); font-size: 21px; line-height: 1.5; }
.editor-window { margin-top: 72px; overflow: hidden; border: 1px solid var(--line); border-radius: 16px; background: var(--panel); }
.editor-titlebar { min-height: 48px; padding: 10px 18px; display: flex; justify-content: space-between; align-items: center; gap: 16px; border-bottom: 1px solid var(--line); color: var(--muted); font-size: 15px; }
.editor-actions, .avatars { display: flex; align-items: center; }
.editor-actions { gap: 16px; }
.avatar { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 50%; color: var(--ground); font-weight: 600; }
.sara-avatar { background: var(--coral); }
.omar-avatar { margin-left: -16px; border: 2px solid var(--panel); background: var(--teal); }
.share-chip { padding: 6px 16px; border-radius: 8px; background: var(--lilac); color: var(--ground); font-weight: 600; }
.editor-body { display: flex; min-width: 0; }
.tool-rail { width: 52px; padding: 14px 0; flex: 0 0 52px; display: flex; flex-direction: column; align-items: center; gap: 20px; border-right: 1px solid var(--line); color: var(--muted); }
.tool-rail svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2; }
.tool-rail span { height: 22px; font-size: 20px; font-weight: 600; line-height: 22px; }
.mock-canvas { min-width: 0; flex: 1; background-image: radial-gradient(circle, var(--grid-dot) 1.2px, transparent 1.3px); background-size: 24px 24px; }
.flow-svg { display: block; width: 100%; height: auto; }
.connectors { fill: none; stroke: var(--muted); stroke-width: 2; }
.node rect, .node path { fill: var(--panel-raised); stroke-width: 2.5; }
.node text { fill: var(--text); font: 21px 'Instrument Sans', sans-serif; text-anchor: middle; dominant-baseline: middle; }
.node-idea rect { stroke: var(--lilac); }.node-decision path { stroke: var(--amber); }.node-build rect { stroke: var(--teal); }
.node-ship rect { fill: var(--teal); stroke: var(--teal); }.node-ship text { fill: var(--ground); font-weight: 600; }
.note rect { stroke: none; }.note-amber rect { fill: var(--amber); }.note-coral rect { fill: var(--coral); }
.note text { fill: var(--ground); font: 600 21px 'Instrument Sans', sans-serif; }
.edge-label { fill: var(--muted); font: 15px 'Instrument Sans', sans-serif; }
.landing .sara-cursor { animation: sara-drift 9s ease-in-out infinite alternate !important; }
.cursor path { fill: var(--coral); stroke: var(--ground); stroke-width: 1.5; }.cursor rect { fill: var(--coral); }.cursor text { fill: var(--ground); text-anchor: middle; font: 600 15px 'Instrument Sans', sans-serif; }
.omar-cursor { transform: translate(770px, 315px); animation: none; }.sara-cursor { transform: translate(540px, 150px); }
.editor-status { min-height: 39px; padding: 9px 18px; display: flex; justify-content: flex-end; border-top: 1px solid var(--line); color: var(--muted); font-size: 14px; }
.features { border-block: 1px solid var(--line); background: var(--panel); }
.features .container { padding-block: 96px; }
.section-heading { display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 48px; }
.section-heading h2, .usecases > h2 { max-width: 9em; margin: 0; font-size: clamp(44px, 6vw, 84px); line-height: .98; }
.section-heading p { max-width: 26em; margin: 0; color: var(--muted); font-size: 20px; line-height: 1.5; }
.feature-list { margin-top: 64px; }
.feature-row { min-height: 116px; padding: 28px 0; display: flex; align-items: center; flex-wrap: wrap; gap: 24px 40px; border-top: 1px solid var(--line); }
.feature-row:last-child { border-bottom: 1px solid var(--line); }
.feature-row > svg { width: 40px; height: 40px; flex: 0 0 40px; }
.feature-row h3 { flex: 1 1 280px; margin: 0; font-size: 38px; line-height: 1.05; }
.feature-row p { flex: 1 1 320px; max-width: 30em; margin: 0; color: var(--muted); font-size: 18px; line-height: 1.55; }
.usecases { padding-block: 96px; scroll-margin-top: 24px; }
.usecase-grid { margin-top: 56px; display: flex; flex-wrap: wrap; gap: 24px; }
.usecase-card { flex: 1 1 280px; min-width: 0; padding: 32px; border: 1px solid var(--line); border-radius: 16px; background: var(--panel); }
.usecase-card.wide { flex: 2 1 560px; }
.usecase-card svg { display: block; width: 100%; height: auto; }
.usecase-card svg > path { fill: none; stroke: var(--muted); stroke-width: 2; }
.usecase-card .stroke-lilac { fill: none; stroke: var(--lilac); stroke-width: 4; }.usecase-card .stroke-amber { fill: none; stroke: var(--amber); stroke-width: 4; }.usecase-card .stroke-teal { fill: none; stroke: var(--teal); stroke-width: 4; }.usecase-card .stroke-coral { fill: none; stroke: var(--coral); stroke-width: 4; }
.usecase-card .fill-coral { fill: var(--coral); }.usecase-card .fill-amber { fill: var(--amber); }.usecase-card .fill-teal { fill: var(--teal); }
.usecase-card h3 { margin: 24px 0 10px; font-size: 36px; line-height: 1.05; }
.usecase-card.wide h3 { font-size: 40px; }
.usecase-card p { max-width: 32em; margin: 0; color: var(--muted); font-size: 18px; line-height: 1.55; }
.closing { border-top: 1px solid var(--line); }
.closing-inner { padding-block: 112px; display: flex; flex-direction: column; align-items: flex-start; gap: 28px; }
.closing h2 { max-width: 9em; margin: 0; font-size: clamp(52px, 8.6vw, 124px); line-height: .95; letter-spacing: -.025em; }
.closing p { margin: 0; color: var(--muted); font-size: 21px; line-height: 1.5; }
.closing-button { padding: 18px 34px; }
.footer { border-top: 1px solid var(--line); }
.footer-grid { padding-block: 40px 52px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap: 28px; }
.footer-brand .brand { font-size: 32px; }.footer-brand p { max-width: 20em; margin: 14px 0 0; color: var(--muted); font-size: 16px; line-height: 1.5; }
.footer-label { margin: 0 0 8px; font: 600 17px/2 'Instrument Sans', sans-serif; }
.footer-link { width: fit-content; min-height: 40px; display: block; padding: 0; border: 0; background: none; color: var(--muted); font: 400 17px/2 'Instrument Sans', sans-serif; text-align: left; text-decoration: none; cursor: pointer; }
.legal { margin: 0; color: var(--muted); font-size: 15px; line-height: 1.6; }
:where(a, button):focus-visible { outline: 3px solid var(--amber); outline-offset: 2px; }
:global(html) { scroll-behavior: smooth; scroll-padding-top: 24px; }
@keyframes sara-drift { from { translate: 0 0; } to { translate: -40px 26px; } }
@media (max-width: 900px) { .hero-intro { align-items: flex-start; flex-direction: column; }.feature-heading { align-items: flex-start; flex-direction: column; gap: 24px; }.usecase-card, .usecase-card.wide { flex-basis: 100%; } }
@media (max-width: 600px) { .container { padding-inline: 20px; }.header { padding: 20px; }.nav { gap: 14px; }.nav-anchor { display: none; }.nav-link { font-size: 16px; }.button-small { min-height: 44px; padding: 9px 14px; font-size: 15px; }.hero { padding: 64px 20px; }.features .container, .usecases { padding-block: 64px; }.feature-row { gap: 16px 20px; }.feature-row h3 { flex-basis: calc(100% - 60px); font-size: 32px; }.feature-row p { margin-left: 60px; flex-basis: 100%; }.usecase-grid { margin-top: 40px; }.usecase-card { padding: 24px; }.usecase-card h3, .usecase-card.wide h3 { font-size: 34px; }.closing-inner { padding-block: 72px; }.closing h2 { font-size: clamp(52px, 14vw, 84px); }.editor-titlebar { padding-inline: 12px; font-size: 13px; }.editor-actions { gap: 8px; }.tool-rail { width: 40px; flex-basis: 40px; gap: 12px; }.editor-status { min-height: 34px; } }
@media (prefers-reduced-motion: reduce) { :global(html) { scroll-behavior: auto; }.landing .sara-cursor { animation: none !important; } }
</style>
