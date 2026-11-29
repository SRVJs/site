<script setup lang="ts">
import { onMounted, ref } from 'vue'

const visible = ref(false)
 onMounted(() => {
  try { visible.value = localStorage.getItem('srvj:analytics-consent') === null } catch { visible.value = false }
 })

function choose(consent: 'accepted' | 'declined') {
  try { localStorage.setItem('srvj:analytics-consent', consent) } catch { /* Keep the choice for this page view. */ }
  visible.value = false
  if (consent === 'accepted') window.dispatchEvent(new Event('srvj:analytics-consent'))
}
</script>

<template>
  <aside v-if="visible" class="analytics-consent" aria-label="Analytics choice">
    <p>We use privacy-focused analytics to understand site visits. You can allow or decline analytics.</p>
    <div><button type="button" @click="choose('declined')">Decline</button><button type="button" class="analytics-consent-accept" @click="choose('accepted')">Allow analytics</button></div>
  </aside>
</template>

<style>
.analytics-consent { position: fixed; right: 16px; bottom: max(16px, env(safe-area-inset-bottom)); z-index: 80; width: min(520px, calc(100vw - 32px)); border: 1px solid var(--line); border-radius: 14px; padding: 18px; background: var(--panel); color: var(--text); box-shadow: var(--shadow-modal); }
.analytics-consent p { margin: 0 0 14px; color: var(--muted); font-size: 15px; line-height: 1.5; }
.analytics-consent > div { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 8px; }
.analytics-consent button { min-height: 40px; border: 1px solid var(--line); border-radius: 9px; padding: 0 13px; background: var(--ground); color: var(--text); font: 600 14px/1 var(--font-ui); cursor: pointer; }
.analytics-consent .analytics-consent-accept { border-color: var(--lilac); background: var(--lilac); color: var(--ground); }
</style>
