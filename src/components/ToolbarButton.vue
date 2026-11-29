<script setup lang="ts">
interface Props {
  label: string
  /** UnoCSS icon class, e.g. `i-carbon-add`. Rendered before the label. */
  icon?: string
  disabled?: boolean
  variant?: 'default' | 'primary' | 'danger'
  /** Toggle-style buttons render a highlighted "on" appearance when true. */
  active?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  icon: '',
  disabled: false,
  variant: 'default',
  active: false,
})

</script>

<template>
  <button
    type="button"
    :disabled="props.disabled"
    :title="props.label"
    :aria-label="props.label"
    :aria-pressed="props.active ? 'true' : undefined"
    class="toolbar-button inline-flex items-center justify-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40"
    :class="[`variant-${props.variant}`, { 'is-active': props.active }]"
  >
    <span v-if="props.icon" :class="props.icon" aria-hidden="true" />
    <span v-else>{{ props.label }}</span>
  </button>
</template>
