<script setup lang="ts">
const tools = [
  { name: 'list_presets', desc: 'Browse available animation presets.' },
  { name: 'generate_animation', desc: 'Build Lottie JSON from a preset + your params.' },
  { name: 'export_preview', desc: 'Write a self-contained playable .html file.' },
  { name: 'validate_lottie', desc: 'Validate any Lottie JSON; errors + stats.' },
  { name: 'suggest_animation', desc: 'Natural language → preset (NIM-powered).' },
  { name: 'verify_render', desc: 'VLM visual QA of a rendered frame (NIM-powered).' },
]
</script>

<template>
  <section>
    <h2>Six tools, one protocol</h2>
    <div class="tools">
      <div v-for="tool in tools" :key="tool.name" class="tool">
        <code>{{ tool.name }}</code>
        <span>{{ tool.desc }}</span>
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

.tools {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 12px;
  margin: 24px 0 56px;
}

.tool {
  background: var(--panel);
  border: 1px solid #1e2230;
  border-radius: 12px;
  padding: 18px;
}

.tool code {
  color: var(--accent2);
  font-size: 13px;
}

.tool span {
  display: block;
  color: var(--muted);
  font-size: 13px;
  margin-top: 4px;
}
</style>
