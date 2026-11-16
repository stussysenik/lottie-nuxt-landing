<script setup lang="ts">
import lottie, { type AnimationItem } from 'lottie-web'

interface AnimationData {
  [key: string]: unknown
}

const PRESETS = ['spinner', 'bounce', 'confetti', 'pulse', 'dots', 'progress']

const stages = ref<HTMLElement[]>([])
const animations = ref<AnimationItem[]>([])

const loadAnimations = async () => {
  const res = await fetch('/anim-data.json')
  const data: AnimationData = await res.json()

  for (const [index, id] of PRESETS.entries()) {
    const el = stages.value[index]
    if (!el) continue
    const anim = lottie.loadAnimation({
      container: el,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      animationData: data[id],
    })
    animations.value.push(anim)
  }
}

onMounted(() => {
  loadAnimations()
})

onBeforeUnmount(() => {
  animations.value.forEach((a) => a.destroy())
})
</script>

<template>
  <section>
    <h2>See them in action</h2>
    <div class="grid">
      <div v-for="id in PRESETS" :key="id" class="card">
        <div ref="stages" class="stage"></div>
        <p>{{ id }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
h2 {
  font-size: 28px;
  margin: 48px 0 16px;
  text-align: center;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin: 40px 0;
}

.card {
  background: var(--panel);
  border: 1px solid #1e2230;
  border-radius: 16px;
  padding: 24px;
  text-align: center;
}

.stage {
  width: 100%;
  aspect-ratio: 1;
  display: grid;
  place-items: center;
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
}

.card p {
  margin: 10px 0 0;
  font-size: 14px;
  color: var(--muted);
}
</style>
