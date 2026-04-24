<template>
  <div class="relative w-full">
    <svg
      class="block w-full"
      :height="height"
      :viewBox="`0 0 ${VBW} ${VBH}`"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient :id="`grad-${uid}`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" :stop-color="color" stop-opacity="0.35" />
          <stop offset="100%" :stop-color="color" stop-opacity="0" />
        </linearGradient>
      </defs>
      <path
        :d="areaPath"
        :fill="`url(#grad-${uid})`"
      />
      <path
        :d="linePath"
        fill="none"
        :stroke="color"
        stroke-width="2.4"
        stroke-linejoin="round"
        stroke-linecap="round"
        vector-effect="non-scaling-stroke"
      />
    </svg>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const VBW = 1000
const VBH = 200

const props = defineProps({
  data: { type: Array, required: true },
  color: { type: String, default: 'rgb(242 78 139)' },
  height: { type: [Number, String], default: 120 }
})

const uid = Math.random().toString(36).slice(2, 9)

const linePath = computed(() => {
  const d = props.data
  if (!d.length) return ''
  const max = Math.max(...d)
  const min = Math.min(...d)
  const range = Math.max(1, max - min)
  const step = VBW / Math.max(1, d.length - 1)
  const pad = 10
  return d
    .map((v, i) => {
      const x = i * step
      const y = VBH - pad - ((v - min) / range) * (VBH - 2 * pad)
      return (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1)
    })
    .join(' ')
})

const areaPath = computed(() => {
  if (!linePath.value) return ''
  return `${linePath.value} L${VBW},${VBH} L0,${VBH} Z`
})
</script>
