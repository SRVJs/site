<script setup lang="ts">
import { ref } from 'vue'
import AuthDialog from '@/components/AuthDialog.vue'
import { useSeo } from '@/composables/useSeo'
import { useAppFonts } from '@/composables/useAppFonts'

useSeo({ title: 'SRVJ | Free Online Diagram Editor & Whiteboard', path: '/' })
useAppFonts()

const authOpen = ref(false)

const features = [
  { icon: 'i-carbon-flow', tint: 'amber', title: 'Flowcharts and diagrams', body: 'Shapes, smart connectors and crow’s-foot ERD tables in a Draw.io-style editor.' },
  { icon: 'i-mdi-draw', tint: 'teal', title: 'Hand-drawn sketch mode', body: 'Switch on a rough look for whiteboard-flavoured diagrams in one click.' },
  { icon: 'i-mdi-sticky-note-outline', tint: 'coral', title: 'Sticky notes and text', body: 'Sticky notes and free text, with colour, fill, stroke and opacity controls.' },
  { icon: 'i-mdi-folder-outline', tint: 'lilac', title: 'Projects and diagrams', body: 'Organise your work into projects, each holding the diagrams you need.' },
  { icon: 'i-mdi-cloud-check-outline', tint: 'amber', title: 'Saved to your account', body: 'Sign in to keep projects in sync across your devices, backed up automatically.' },
  { icon: 'i-mdi-share-variant-outline', tint: 'coral', title: 'Share a link', body: 'Hand a teammate a room link and work on the same canvas together.' },
]

const useCases = [
  { title: 'Map any process, end to end', body: 'Drop shapes, snap smart connectors between them, and keep the layout tidy as it grows.', kind: 'flow' },
  { title: 'Think out loud with your team', body: 'Sticky notes, free text and live cursors on a canvas that never runs out of room.', kind: 'notes' },
  { title: 'Design your database', body: 'Crow’s-foot ERD tables with connectors that stay attached when you move things around.', kind: 'tables' },
  { title: 'Branch out from one idea', body: 'Start with a single node and grow the mind map in any direction.', kind: 'mindmap' },
]
</script>

<template>
  <main class="landing-page">
    <header class="landing-header">
      <RouterLink to="/" class="landing-brand" aria-label="SRVJ home">
        <svg viewBox="0 0 46 42" aria-hidden="true">
          <path d="M8 9 19 18 34 33" fill="none" stroke="#A9B1D9" stroke-width="2.5" />
          <circle cx="8" cy="9" r="5" fill="#FFC857" />
          <circle cx="34" cy="33" r="5" fill="#3DD6C6" />
        </svg>
        <span>SRVJ</span>
      </RouterLink>
      <nav aria-label="Main navigation">
        <a href="#features">Features</a>
        <a href="#use-cases">Use cases</a>
        <button type="button" class="landing-signin" @click="authOpen = true">Sign in</button>
        <RouterLink to="/free" class="landing-get-started">Get started</RouterLink>
      </nav>
    </header>

    <section class="landing-hero">
      <h1>The diagram editor that works<br class="wide-break" />the way you think</h1>
      <div class="landing-intro">
        <p>Flowcharts, ERDs, mind maps and sticky notes on one infinite canvas. Open it in your browser and start drawing.</p>
        <RouterLink to="/free" class="landing-primary">Start drawing</RouterLink>
      </div>

      <div class="editor-preview" aria-label="Preview of a diagram in the SRVJ editor">
        <header class="preview-topbar">
          <span>Product launch / Release flow</span>
          <div class="preview-collaborators" aria-label="Two collaborators">
            <span>S</span><span>O</span>
            <span>Share</span>
          </div>
        </header>
        <div class="preview-body">
          <aside class="preview-tools" aria-hidden="true">
            <span class="i-mdi-cursor-default-outline" />
            <span class="i-mdi-rectangle-outline" />
            <span class="i-mdi-ray-start-arrow" />
            <span class="i-mdi-table" />
            <span class="i-mdi-format-text" />
          </aside>
          <div class="preview-canvas">
            <svg class="preview-connectors" viewBox="0 0 1500 620" preserveAspectRatio="none" aria-hidden="true">
              <path d="M285 325H415M610 325H735M970 325H1110M510 400V505H285V400" />
              <path d="M415 325l-18-10v20zM735 325l-18-10v20zM1110 325l-18-10v20zM285 400l-10 18h20z" />
            </svg>
            <div class="preview-note note-yellow">Don’t forget<br />the demo!</div>
            <div class="preview-node node-idea">Idea</div>
              <div class="preview-node node-decision"><span>Viable?</span></div>
            <div class="preview-node node-build">Build it</div>
            <div class="preview-node node-ship">Ship</div>
            <div class="preview-note note-coral">+ pricing page</div>
            <div class="preview-cursor cursor-coral"><span />Sara</div>
            <div class="preview-cursor cursor-teal"><span />Omar</div>
          </div>
        </div>
        <footer class="preview-footer"><span>100%</span></footer>
      </div>
    </section>

    <section id="features" class="landing-features">
      <div class="landing-section-heading">
        <h2>Six tools that feel like one</h2>
        <p>Flowcharts, sketches, sticky notes and tables live side by side. No switching apps, no exporting between them.</p>
      </div>
      <ul>
        <li v-for="feature in features" :key="feature.title">
          <span class="feature-icon" :class="`tint-${feature.tint}`"><span :class="feature.icon" aria-hidden="true" /></span>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.body }}</p>
        </li>
      </ul>
    </section>

    <section id="use-cases" class="landing-usecases">
      <h2>One canvas, endless uses</h2>
      <div class="usecase-grid">
        <article v-for="item in useCases" :key="item.kind" class="usecase-card">
          <div class="usecase-art" :class="`art-${item.kind}`" aria-hidden="true">
            <template v-if="item.kind === 'flow'">
              <span class="art-pill" /><span class="art-diamond" /><span class="art-box" /><span class="art-pill art-pill-end" />
            </template>
            <template v-else-if="item.kind === 'notes'"><span class="art-note amber-note" /><span class="art-note coral-note" /><span class="art-note teal-note" /></template>
            <template v-else-if="item.kind === 'tables'"><span class="art-table"><i v-for="row in 4" :key="row" /></span><span class="art-table art-table-second"><i v-for="row in 4" :key="row" /></span></template>
            <template v-else><span class="mind-root" /><span class="mind-branch branch-one" /><span class="mind-branch branch-two" /><span class="mind-branch branch-three" /><span class="mind-branch branch-four" /></template>
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.body }}</p>
        </article>
      </div>
    </section>

    <section class="landing-cta">
      <div>
        <h2>Open the canvas. Start thinking.</h2>
        <p>No limits. Your next diagram is one click away.</p>
        <RouterLink to="/free" class="landing-primary">Start drawing, it’s free</RouterLink>
      </div>
    </section>

    <footer class="landing-footer">
      <div class="footer-brand"><span>SRVJ</span><p>The free, browser-based diagram editor and whiteboard.</p></div>
      <div><h3>Product</h3><a href="#features">Features</a><a href="#use-cases">Use cases</a></div>
      <div><h3>Account</h3><button type="button" @click="authOpen = true">Sign in</button><RouterLink to="/free">Get started</RouterLink></div>
      <p class="footer-credit">© {{ new Date().getFullYear() }} SRVJ. Free online diagram editor and whiteboard, by elrefai. Built for people who think out loud.</p>
    </footer>

    <AuthDialog :open="authOpen" @close="authOpen = false" />
  </main>
</template>

<style scoped>
.landing-page { --lp-ground:#141935; --lp-panel:#1A2048; --lp-line:#3A4380; --lp-text:#F1F3FF; --lp-muted:#A9B1D9; --lp-coral:#FF7A6B; --lp-teal:#3DD6C6; --lp-amber:#FFC857; --lp-lilac:#A78BFA; min-height:100vh; overflow:hidden; background:var(--lp-ground); color:var(--lp-text); font-family:var(--font-ui); }
.landing-header { width:min(1688px,calc(100% - 64px)); height:112px; margin:auto; display:flex; align-items:center; justify-content:space-between; }
.landing-brand { display:flex; align-items:center; gap:10px; color:var(--lp-text); text-decoration:none; font:36px/1 var(--font-display); letter-spacing:-.02em; }
.landing-brand svg { width:44px; height:42px; }
.landing-header nav { display:flex; align-items:center; gap:42px; }
.landing-header nav a,.landing-signin { color:var(--lp-muted); text-decoration:none; font-size:18px; font-weight:500; }
.landing-signin { border:0; padding:0; background:transparent; cursor:pointer; }
.landing-get-started { display:inline-flex; min-height:56px; align-items:center; border-radius:12px; padding:0 28px; background:var(--lp-text); color:var(--lp-ground)!important; font-weight:600!important; }
.landing-hero { width:min(1688px,calc(100% - 64px)); margin:42px auto 0; }
.landing-hero h1 { margin:0; font:400 clamp(72px,8.3vw,154px)/.94 var(--font-display); letter-spacing:-.035em; }
.landing-intro { display:flex; align-items:center; gap:110px; margin:50px 0 96px; }
.landing-intro p { max-width:850px; margin:0; color:var(--lp-muted); font-size:24px; line-height:1.55; }
.landing-primary { min-height:70px; display:inline-flex; flex:0 0 auto; align-items:center; justify-content:center; border:0; border-radius:14px; padding:0 34px; background:var(--lp-coral); color:var(--lp-ground); text-decoration:none; font-size:22px; font-weight:600; }
.editor-preview { overflow:hidden; border:1px solid var(--lp-line); border-radius:22px; background:var(--lp-panel); }
.preview-topbar { height:72px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--lp-line); padding:0 24px; color:var(--lp-muted); font-size:18px; }
.preview-collaborators { display:flex; align-items:center; }
.preview-collaborators > span { width:36px; height:36px; display:grid; place-items:center; margin-left:-8px; border:2px solid var(--lp-panel); border-radius:50%; background:var(--lp-coral); color:var(--lp-ground); font-size:16px; font-weight:600; }
.preview-collaborators > span:nth-child(2) { background:var(--lp-teal); }
.preview-collaborators > span:last-of-type { min-height:42px; display:flex; align-items:center; margin-left:16px; border-radius:10px; padding:0 20px; background:var(--lp-lilac); color:var(--lp-ground); font-size:16px; font-weight:600; }
.preview-body { height:620px; display:flex; }
.preview-tools { width:68px; display:flex; flex-direction:column; align-items:center; gap:28px; border-right:1px solid var(--lp-line); padding-top:28px; color:var(--lp-muted); font-size:24px; }
.preview-tools span:first-child { color:var(--lp-amber); }
.preview-canvas { position:relative; flex:1; overflow:hidden; background-color:#171D41; background-image:radial-gradient(#2B3470 1.5px,transparent 1.6px); background-size:24px 24px; }
.preview-connectors { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
.preview-connectors path { fill:none; stroke:#A9B1D9; stroke-width:3; }
.preview-connectors path:nth-child(2) { fill:#A9B1D9; stroke:none; }
.preview-node,.preview-note { position:absolute; display:grid; place-items:center; font-size:23px; font-weight:600; }
.preview-node { height:96px; border:3px solid var(--lp-lilac); border-radius:48px; background:var(--lp-panel); }
.node-idea { top:42%; left:5%; width:220px; }
.node-decision { top:39%; left:27%; width:170px; height:170px; border:0; border-radius:0; background:var(--lp-amber); clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%); transform:none; }.node-decision span { transform:rotate(-45deg); }
.node-build { top:42%; left:49%; width:230px; border-color:var(--lp-teal); border-radius:16px; }
.node-ship { top:42%; right:6%; width:220px; border:0; background:var(--lp-teal); color:var(--lp-ground); }
.preview-note { top:9%; left:5%; width:260px; height:150px; padding:20px; background:var(--lp-amber); color:var(--lp-ground); transform:rotate(-3deg); text-align:left; }
.note-coral { top:10%; right:6%; width:240px; height:140px; background:var(--lp-coral); transform:rotate(2deg); }
.preview-cursor { position:absolute; display:flex; align-items:center; gap:7px; font-size:15px; }
.preview-cursor span { width:0; height:0; border-top:22px solid currentColor; border-right:12px solid transparent; }
.cursor-coral { top:35%; left:63%; color:var(--lp-coral); }.cursor-teal { top:69%; right:18%; color:var(--lp-teal); }
.preview-footer { height:50px; display:flex; justify-content:flex-end; align-items:center; border-top:1px solid var(--lp-line); padding:0 24px; color:var(--lp-muted); }
.landing-features,.landing-usecases,.landing-cta,.landing-footer { padding-right:max(32px,calc((100% - 1688px)/2)); padding-left:max(32px,calc((100% - 1688px)/2)); }
.landing-features { margin-top:120px; padding-top:120px; padding-bottom:120px; border-block:1px solid var(--lp-line); background:#1A2048; }
.landing-section-heading { display:grid; grid-template-columns:1.2fr 1fr; align-items:end; gap:60px; margin-bottom:78px; }
.landing-section-heading h2,.landing-usecases h2,.landing-cta h2 { margin:0; font:400 clamp(58px,6.5vw,112px)/.98 var(--font-display); letter-spacing:-.03em; }
.landing-section-heading p { max-width:690px; margin:0 0 6px; color:var(--lp-muted); font-size:22px; line-height:1.5; }
.landing-features ul { margin:0; padding:0; list-style:none; }
.landing-features li { min-height:116px; display:grid; grid-template-columns:80px 1fr 1fr; align-items:center; gap:24px; border-top:1px solid var(--lp-line); }
.landing-features li:last-child { border-bottom:1px solid var(--lp-line); }
.feature-icon { font-size:30px; }
.tint-amber { color:var(--lp-amber); }.tint-teal { color:var(--lp-teal); }.tint-coral { color:var(--lp-coral); }.tint-lilac { color:var(--lp-lilac); }
.landing-features h3 { margin:0; font:400 34px/1.15 var(--font-display); }
.landing-features li p { margin:0; color:var(--lp-muted); font-size:18px; line-height:1.5; }
.landing-usecases { padding-top:130px; padding-bottom:140px; }
.landing-usecases > h2 { margin-bottom:64px; }
.usecase-grid { display:grid; grid-template-columns:1.2fr 1fr; gap:28px; }
.usecase-card { min-height:470px; overflow:hidden; border:1px solid var(--lp-line); border-radius:18px; padding:32px; background:var(--lp-panel); }
.usecase-card h3 { margin:22px 0 8px; font:400 34px/1.1 var(--font-display); }
.usecase-card p { max-width:780px; margin:0; color:var(--lp-muted); font-size:18px; line-height:1.5; }
.usecase-art { position:relative; height:220px; display:flex; align-items:center; justify-content:center; gap:20px; }
.art-pill,.art-box,.art-diamond { width:150px; height:64px; border:4px solid var(--lp-lilac); border-radius:40px; background:var(--lp-panel); }
.art-diamond { width:110px; height:110px; border-color:var(--lp-amber); border-radius:4px; transform:rotate(45deg); }
.art-box { border-color:var(--lp-teal); border-radius:14px; }.art-pill-end { background:var(--lp-teal); border-color:var(--lp-teal); }
.art-notes { gap:24px; }.art-note { width:130px; height:150px; border-radius:6px; transform:rotate(-6deg); }.amber-note { background:var(--lp-amber); }.coral-note { background:var(--lp-coral); transform:rotate(5deg); }.teal-note { background:var(--lp-teal); transform:rotate(-2deg); }
.art-tables { gap:36px; }.art-table { width:170px; height:150px; display:flex; flex-direction:column; border:4px solid var(--lp-lilac); }.art-table i { flex:1; border-bottom:3px solid var(--lp-lilac); }.art-table i:last-child { border:0; }.art-table-second { border-color:var(--lp-teal); }.art-table-second i { border-color:var(--lp-teal); }
.art-mindmap { gap:0; }.mind-root,.mind-branch { position:absolute; width:120px; height:55px; border:4px solid var(--lp-amber); border-radius:40px; background:var(--lp-panel); }.mind-branch { width:130px; border-color:var(--lp-teal); }.mind-root { z-index:1; background:var(--lp-amber); }.branch-one { top:20px; left:8%; border-color:var(--lp-teal); }.branch-two { top:20px; right:8%; border-color:var(--lp-coral); }.branch-three { bottom:15px; left:8%; border-color:var(--lp-lilac); }.branch-four { bottom:15px; right:8%; border-color:var(--lp-amber); }
.landing-cta { padding-top:120px; padding-bottom:120px; border-top:1px solid var(--lp-line); }
.landing-cta h2 { max-width:1050px; }.landing-cta p { margin:28px 0; color:var(--lp-muted); font-size:20px; }
.landing-footer { min-height:230px; display:grid; grid-template-columns:1.2fr 1fr 1fr 1.3fr; gap:56px; align-items:start; padding-top:52px; padding-bottom:56px; border-top:1px solid var(--lp-line); background:var(--lp-panel); }
.landing-footer div { display:flex; flex-direction:column; gap:12px; }.landing-footer a,.landing-footer button,.landing-footer p { color:var(--lp-muted); text-decoration:none; font:400 16px/1.5 var(--font-ui); }.landing-footer button { width:max-content; border:0; padding:0; background:none; cursor:pointer; }.landing-footer h3 { margin:0 0 5px; font-size:17px; color:var(--lp-text); }.footer-brand > span { font:28px/1 var(--font-display); color:var(--lp-text); }.footer-brand p,.footer-credit { margin:0; }.footer-credit { max-width:350px; }
@media (max-width:900px) {
  .landing-header,.landing-hero { width:calc(100% - 40px); }.landing-header { height:84px; }.landing-header nav { gap:18px; }.landing-header nav a,.landing-signin { font-size:14px; }.landing-get-started { min-height:44px; padding:0 16px; }
  .landing-hero { margin-top:36px; }.landing-hero h1 { font-size:clamp(58px,10vw,90px); }.landing-intro { align-items:flex-start; flex-direction:column; gap:22px; margin:32px 0 52px; }.landing-intro p { font-size:18px; }.landing-primary { min-height:54px; font-size:18px; }
  .preview-body { height:450px; }.preview-node:not(.node-decision) { transform:scale(.72); }.node-decision { transform:scale(.72); }.preview-note { transform:scale(.72) rotate(-3deg); transform-origin:top left; }.note-coral { transform:scale(.72) rotate(2deg); transform-origin:top right; }
  .landing-features,.landing-usecases,.landing-cta,.landing-footer { padding-right:28px; padding-left:28px; }.landing-section-heading { grid-template-columns:1fr; gap:22px; }.landing-features li { grid-template-columns:50px 1fr; padding:20px 0; }.landing-features li p { grid-column:2; }.landing-features h3 { font-size:28px; }.usecase-grid { grid-template-columns:1fr 1fr; }.usecase-card { min-height:390px; padding:22px; }.usecase-art { transform:scale(.85); }.landing-footer { grid-template-columns:1fr 1fr; }
}
@media (max-width:600px) {
  .landing-header nav { gap:12px; }.landing-header nav a[href="#features"],.landing-header nav a[href="#use-cases"] { display:none; }.landing-brand { font-size:28px; }.landing-brand svg { width:34px; }.landing-hero h1 { font-size:clamp(48px,13vw,74px); }.wide-break { display:none; }.landing-intro p { font-size:16px; }
  .preview-topbar { height:56px; padding:0 12px; font-size:12px; }.preview-collaborators > span:not(:last-of-type) { width:28px; height:28px; }.preview-collaborators > span:last-of-type { min-height:34px; margin-left:8px; padding:0 10px; font-size:12px; }.preview-body { height:320px; }.preview-tools { width:40px; gap:18px; padding-top:18px; font-size:17px; }.preview-canvas { min-width:500px; }.editor-preview { overflow-x:auto; }.preview-footer { height:36px; }
  .landing-features { margin-top:68px; padding-top:68px; padding-bottom:68px; }.landing-section-heading h2,.landing-usecases h2,.landing-cta h2 { font-size:54px; }.landing-section-heading p { font-size:17px; }.landing-features li { grid-template-columns:36px 1fr; gap:14px; }.landing-features h3 { font-size:24px; }.landing-features li p { font-size:15px; }.feature-icon { font-size:24px; }
  .landing-usecases { padding-top:72px; padding-bottom:76px; }.usecase-grid { grid-template-columns:1fr; gap:16px; }.usecase-card { min-height:350px; }.usecase-art { height:190px; }.usecase-card h3 { font-size:30px; }.usecase-card p { font-size:16px; }.landing-cta { padding-top:72px; padding-bottom:72px; }.landing-cta p { font-size:17px; }.landing-footer { grid-template-columns:1fr 1fr; gap:32px 20px; padding:36px 22px; }.footer-credit { grid-column:1 / -1; }
}
</style>
