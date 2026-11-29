<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch, nextTick } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import AuthDialog from '@/components/AuthDialog.vue'
import { renderLegalMarkdown } from '@/utils/legalMarkdown'
import privacySource from '../../content/legal/privacy.md?raw'
import termsSource from '../../content/legal/terms.md?raw'

const route = useRoute()
const authOpen = ref(false)
const activeHeading = ref('')
let headingObserver: IntersectionObserver | undefined
const source = computed(() => route.path === '/privacy' ? privacySource : termsSource)
const article = computed(() => renderLegalMarkdown(source.value))
const headingIds = computed(() => [...article.value.html.matchAll(/<h2 id="([^"]+)"><a[^>]*>.*?<\/a>(.*?)<\/h2>/g)].map((match) => ({ id: match[1], label: match[2].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&') })) )
const title = computed(() => `${article.value.title} | SRVJ`)
const description = computed(() => route.path === '/privacy'
  ? 'Learn how SRVJ handles account information, diagrams, collaboration, and browser storage.'
  : 'Read the terms for using SRVJ, the browser-based diagram editor and whiteboard.')
function printPage() { window.print() }
function observeHeadings() {
  headingObserver?.disconnect()
  const headings = document.querySelectorAll<HTMLElement>('.legal-markdown > h2[id]')
  if (!('IntersectionObserver' in window) || headings.length === 0) return
  headingObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
    if (visible[0]) activeHeading.value = (visible[0].target as HTMLElement).id
  }, { rootMargin: '-96px 0px -70% 0px' })
  headings.forEach((heading) => headingObserver?.observe(heading))
}
onMounted(observeHeadings)
watch(() => route.path, async () => { await nextTick(); observeHeadings() })
onBeforeUnmount(() => headingObserver?.disconnect())

useHead(() => ({
  title: title.value,
  meta: [
    { name: 'description', content: description.value },
    { property: 'og:title', content: title.value },
    { property: 'og:description', content: description.value },
    { property: 'og:url', content: `https://srvj.elrefai.me${route.path}` },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
    { name: 'twitter:title', content: title.value },
    { name: 'twitter:description', content: description.value },
  ],
  link: [
    { rel: 'canonical', href: `https://srvj.elrefai.me${route.path}` },
    { rel: 'alternate', hreflang: 'en', href: `https://srvj.elrefai.me${route.path}` },
  ],
}))
</script>

<template>
  <div class="legal-page">
    <a class="legal-skip" href="#legal-article">Skip to article</a>
    <header class="legal-header">
      <RouterLink to="/" class="legal-brand" aria-label="SRVJ home"><img src="/favicon.png" alt="SRVJ" width="44" height="44" /></RouterLink>
      <nav aria-label="Account navigation">
        <button type="button" @click="authOpen = true">Sign in</button>
        <button type="button" class="legal-header-cta" @click="authOpen = true">Get started</button>
      </nav>
    </header>

    <main id="legal-article" class="legal-layout" aria-labelledby="legal-page-title">
      <aside class="legal-toc">
        <details>
          <summary>On this page</summary>
          <nav aria-label="Table of contents"><a v-for="heading in headingIds" :key="heading.id" :class="{ 'is-current': activeHeading === heading.id }" :href="`#${heading.id}`">{{ heading.label }}</a></nav>
        </details>
        <nav class="legal-toc-desktop" aria-label="Table of contents"><a v-for="heading in headingIds" :key="heading.id" :class="{ 'is-current': activeHeading === heading.id }" :href="`#${heading.id}`">{{ heading.label }}</a></nav>
      </aside>

      <article class="legal-article">
        <header class="legal-title-block">
          <h1 id="legal-page-title">{{ article.title }}</h1>
          <p>Version {{ article.version }}, effective <span :class="{ 'legal-placeholder': article.effectiveDate.startsWith('[PLACEHOLDER') }">{{ article.effectiveDate }}</span>. Last updated <span :class="{ 'legal-placeholder': article.lastUpdated.startsWith('[PLACEHOLDER') }">{{ article.lastUpdated }}</span>.</p>
          <button class="legal-print" type="button" @click="printPage">Print or save as PDF</button>
        </header>
        <div class="legal-markdown" v-html="article.html" />
      </article>
    </main>

    <footer class="legal-footer">
      <div><RouterLink to="/" class="legal-footer-brand"><img src="/favicon.png" alt="" width="40" height="40" /><span>SRVJ</span></RouterLink><p>The free, browser-based diagram editor and whiteboard.</p></div>
      <div><h2 id="legal-footer-product">Product</h2><RouterLink to="/#features">Features</RouterLink><RouterLink to="/#usecases">Use cases</RouterLink></div>
      <div><h2 id="legal-footer-account">Account</h2><button type="button" @click="authOpen = true">Sign in</button><button type="button" @click="authOpen = true">Get started</button></div>
      <div><h2 id="legal-footer-legal">Legal</h2><RouterLink to="/privacy">Privacy policy</RouterLink><RouterLink to="/terms">Terms of service</RouterLink></div>
      <p class="legal-footer-copy">© 2026 SRVJ. Free online diagram editor and whiteboard, by elrefai.<br />Built for people who think out loud.</p>
    </footer>
    <AuthDialog :open="authOpen" @close="authOpen = false" />
  </div>
</template>

<style>
.legal-page { min-height: 100vh; background-color: var(--ground); background-image: radial-gradient(circle, var(--grid-dot) 1.2px, transparent 1.3px); background-size: 24px 24px; color: var(--text); font-family: var(--font-ui); }
.legal-skip { position: fixed; top: 8px; left: 8px; z-index: 100; transform: translateY(-150%); border-radius: 8px; padding: 10px 14px; background: var(--panel); color: var(--text); }
.legal-skip:focus { transform: translateY(0); }
.legal-header { min-height: 80px; max-width: 1240px; margin: auto; padding: 16px 32px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.legal-brand img { width: 44px; height: 44px; border-radius: 10px; }
.legal-header nav { display: flex; align-items: center; gap: 16px; }
.legal-header button, .legal-footer button { min-height: 40px; border: 0; padding: 0 10px; background: transparent; color: var(--muted); font: 500 16px/1.3 var(--font-ui); text-decoration: none; cursor: pointer; }
.legal-header button:hover, .legal-footer a:hover, .legal-footer button:hover { color: var(--amber); }
.legal-header .legal-header-cta { min-height: 44px; border-radius: 10px; padding: 0 18px; background: var(--text); color: var(--ground); font-weight: 600; }
.legal-header .legal-header-cta:hover { background: var(--amber); color: var(--ground); }
.legal-layout { width: min(100%, 1184px); margin: auto; padding: 64px 32px 112px; display: grid; grid-template-columns: 260px minmax(0, 720px); justify-content: space-between; gap: 48px; }
.legal-toc { position: sticky; top: 96px; align-self: start; max-height: calc(100vh - 120px); overflow-y: auto; }
.legal-toc details { display: none; }
.legal-toc nav { display: flex; flex-direction: column; gap: 4px; }
.legal-toc a { border-left: 2px solid transparent; padding: 7px 12px; color: var(--muted); font-size: 15px; line-height: 1.4; text-decoration: none; }
.legal-toc a:hover, .legal-toc a:focus-visible { border-color: var(--lilac); color: var(--text); }
.legal-toc a.is-current { border-color: var(--lilac); color: var(--text); }
.legal-article { min-width: 0; max-width: 720px; }
.legal-title-block { margin-bottom: 48px; }
.legal-title-block h1 { margin: 0; font: 400 clamp(44px, 6vw, 72px)/1 var(--font-display); letter-spacing: -.02em; }
.legal-title-block p { margin: 16px 0; color: var(--muted); font-size: 17px; line-height: 1.5; }
.legal-print { min-height: 42px; border: 1px solid var(--line); border-radius: 9px; padding: 0 14px; background: var(--panel); color: var(--text); font: 500 15px/1 var(--font-ui); cursor: pointer; }
.legal-print:hover { border-color: var(--lilac); }
.legal-markdown { color: var(--text); font-size: 18px; line-height: 1.7; overflow-wrap: anywhere; }
.legal-markdown > h2 { position: relative; margin: 56px 0 16px; scroll-margin-top: 96px; font: 400 36px/1.1 var(--font-display); letter-spacing: -.02em; }
.legal-markdown > h3 { margin: 32px 0 8px; font: 600 20px/1.35 var(--font-ui); }
.legal-markdown p { margin: 0 0 16px; }
.legal-markdown ul { display: flex; flex-direction: column; gap: 8px; margin: 0 0 20px; padding-left: 24px; }
.legal-markdown a { color: var(--lilac); text-decoration: underline; text-underline-offset: 3px; }
.legal-markdown a:hover { color: var(--amber); }
.legal-markdown code { border-radius: 4px; padding: 2px 5px; background: var(--panel); font-size: .88em; }
.legal-markdown .legal-heading-link { position: absolute; left: -26px; color: var(--lilac); opacity: 0; text-decoration: none; }
.legal-markdown h2:hover .legal-heading-link, .legal-markdown .legal-heading-link:focus-visible { opacity: 1; }
.legal-summary { margin: 0 0 48px; border: 1px solid var(--line); border-radius: 14px; padding: 24px 28px; background: var(--panel); }
.legal-summary h2 { margin: 0 0 12px; font: 600 16px/1.4 var(--font-ui); }
.legal-placeholder { padding: 0 2px; background: transparent; color: inherit; text-decoration: underline; text-decoration-color: var(--amber); text-decoration-thickness: 2px; text-underline-offset: 3px; }
.legal-summary ul { display: flex; flex-direction: column; gap: 12px; margin: 0; padding-left: 22px; font-size: 18px; }
.legal-table-wrap { max-width: 100%; margin: 24px 0; overflow-x: auto; border: 1px solid var(--line); border-radius: 10px; }
.legal-table-wrap table { width: 100%; min-width: 640px; border-collapse: collapse; font-size: 16px; line-height: 1.5; }
.legal-table-wrap th, .legal-table-wrap td { border-bottom: 1px solid var(--line); padding: 12px 16px; text-align: left; vertical-align: top; }
.legal-table-wrap th { background: var(--panel); font-weight: 600; }
.legal-table-wrap tr:last-child td { border-bottom: 0; }
.legal-footer { border-top: 1px solid var(--line); padding: 40px max(32px, calc((100% - 1184px) / 2)) 52px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 24px; }
.legal-footer > div { display: flex; flex-direction: column; align-items: flex-start; }
.legal-footer h2 { margin: 0 0 8px; font: 600 17px/1.5 var(--font-ui); }
.legal-footer a { min-height: 36px; display: flex; align-items: center; color: var(--muted); font-size: 16px; text-decoration: none; }
.legal-footer button { padding: 0; }
.legal-footer .legal-footer-brand { display: inline-flex; align-items: center; gap: 8px; color: var(--text); font: 400 32px/1 var(--font-display); }
.legal-footer-brand img { width: 40px; height: 40px; border-radius: 9px; }
.legal-footer p { margin: 12px 0 0; color: var(--muted); font-size: 15px; line-height: 1.6; }
.legal-footer .legal-footer-copy { margin: 0; }
@media (max-width: 1023px) { .legal-layout { grid-template-columns: minmax(0, 720px); justify-content: center; gap: 24px; padding-top: 40px; }.legal-toc { position: static; max-height: none; }.legal-toc details { display: block; border: 1px solid var(--line); border-radius: 10px; background: var(--panel); }.legal-toc summary { min-height: 48px; padding: 12px 16px; cursor: pointer; }.legal-toc details nav { padding: 0 8px 10px; }.legal-toc-desktop { display: none !important; } }
@media (max-width: 600px) { .legal-header { min-height: 68px; padding: 12px 20px; }.legal-header nav { gap: 4px; }.legal-header button { font-size: 14px; }.legal-layout { padding: 32px 20px 72px; }.legal-title-block { margin-bottom: 36px; }.legal-title-block p { font-size: 15px; }.legal-markdown { font-size: 17px; }.legal-markdown > h2 { margin-top: 44px; font-size: 32px; }.legal-summary { padding: 20px; }.legal-summary ul { font-size: 16px; }.legal-footer { padding: 32px 20px 40px; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px 16px; } }
@media print { .legal-page { background: white !important; color: black !important; }.legal-header, .legal-footer, .legal-toc, .legal-skip, .legal-print { display: none !important; }.legal-layout { display: block; width: auto; padding: 0; }.legal-article, .legal-markdown { max-width: none; color: black; }.legal-markdown a { color: black; }.legal-markdown a[href^="http"]::after { content: " (" attr(href) ")"; font-size: 85%; }.legal-markdown h2, .legal-markdown h3, .legal-markdown li { break-inside: avoid; }.legal-markdown h2 { break-after: avoid; }.legal-summary, .legal-table-wrap { border-color: #aaa; background: white; }.legal-table-wrap { overflow: visible; }.legal-table-wrap table { min-width: 0; }.legal-table-wrap th { background: #eee; } }
</style>
