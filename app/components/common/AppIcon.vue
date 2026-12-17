<template>
  <UIcon v-if="isIconify" :name="name" mode="svg" :customize="thicken" :style="{ width: sizePx, height: sizePx }" class="shrink-0" />
  <component :is="iconComponent" v-else :size="size" :stroke-width="strokeWidth" />
</template>

<script setup>
const props = defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: 20 },
  strokeWidth: { type: Number, default: 2 },
  fallback: { type: String, default: 'help-circle' },
})

const isIconify = computed(() => props.name?.includes(':'))
const sizePx = computed(() => (typeof props.size === 'number' || /^\d+$/.test(props.size) ? `${props.size}px` : props.size))
const iconComponent = computed(() => (isIconify.value ? null : lucideIcon(props.name, props.fallback)))

const extraStrokePx = computed(() => {
  const px = Number.parseFloat(sizePx.value) || 20
  return ((props.strokeWidth * px) / 24) * 0.2
})
function thicken(content) {
  return content.replaceAll(
    'fill="currentColor"',
    `fill="currentColor" stroke="currentColor" stroke-width="${extraStrokePx.value}" stroke-linejoin="round" vector-effect="non-scaling-stroke"`,
  )
}
</script>
