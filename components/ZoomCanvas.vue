<script setup>
// Zoom façon Prezi : une grande image, une « caméra » qui se déplace à chaque clic.
// steps : zones [x0, y0, x1, y1] en fractions de l'image (0 à 1). L'étape 0 est utilisée pour step = 0.
import { computed } from 'vue'

const props = defineProps({
  src: { type: String, required: true },
  ratio: { type: Number, required: true },        // largeur / hauteur de l'image
  steps: { type: Array, required: true },
  captions: { type: Array, default: () => [] },
  step: { type: Number, default: 0 },
  width: { type: Number, default: 980 },          // zone visible (px, canevas Slidev)
  height: { type: Number, default: 528 },
})

// image « contenue » dans la zone visible au zoom 1
const base = computed(() => {
  const h = props.height
  const w = h * props.ratio
  return w <= props.width ? { w, h } : { w: props.width, h: props.width / props.ratio }
})

const current = computed(() => Math.min(Math.max(props.step, 0), props.steps.length - 1))

const transform = computed(() => {
  const [x0, y0, x1, y1] = props.steps[current.value]
  const { w, h } = base.value
  const rx = x0 * w, ry = y0 * h, rw = (x1 - x0) * w, rh = (y1 - y0) * h
  const s = Math.min(props.width / rw, props.height / rh)
  const tx = (props.width - rw * s) / 2 - rx * s
  const ty = (props.height - rh * s) / 2 - ry * s
  return `translate(${tx}px, ${ty}px) scale(${s})`
})
</script>

<template>
  <div class="zc" :style="{ width: width + 'px', height: height + 'px' }">
    <div class="zc-stage" :style="{ width: base.w + 'px', height: base.h + 'px', transform }">
      <img :src="src" :style="{ width: base.w + 'px', height: base.h + 'px' }" />
    </div>
    <div v-if="captions[current]" class="zc-caption">{{ captions[current] }}</div>
  </div>
</template>

<style scoped>
.zc { position: absolute; top: 0; left: 0; overflow: hidden; background: #fff; }
.zc-stage { transform-origin: 0 0; transition: transform 0.9s cubic-bezier(0.65, 0, 0.35, 1); will-change: transform; }
.zc-stage img { display: block; max-width: none; }
.zc-caption {
  position: absolute; left: 50%; bottom: 10px; transform: translateX(-50%);
  background: linear-gradient(135deg,rgba(180,83,9,0.75),rgba(120,53,15,0.75)); color: #fde68a;
  font-size: 0.72rem; font-weight: 600; letter-spacing: 1px;
  padding: 4px 16px; border-radius: 14px; white-space: nowrap;
  box-shadow: 0 2px 8px rgba(0,0,0,0.25);
}
</style>
