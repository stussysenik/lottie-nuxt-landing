<script setup lang="ts">
const tiers = [
  {
    name: 'Open Source',
    amount: '$0',
    sub: 'free forever',
    features: ['All 6 core presets', 'generate · preview · validate', 'MIT license'],
    pro: false,
  },
  {
    name: 'Pro',
    amount: '$29',
    sub: 'one-time',
    features: ['Everything in OSS', '30+ premium presets', 'Custom brand color packs'],
    pro: true,
  },
  {
    name: 'NIM Cloud',
    amount: '$0.01',
    sub: '/ suggestion or verify call',
    features: ['suggest_animation AI', 'verify_render VLM QA', 'Powered by NVIDIA NIM'],
    pro: false,
  },
]
</script>

<template>
  <section>
    <h2>Pricing</h2>
    <div class="pricing">
      <div v-for="tier in tiers" :key="tier.name" class="price" :class="{ pro: tier.pro }">
        <h3>{{ tier.name }}</h3>
        <div class="amt">{{ tier.amount }}</div>
        <div class="samt">{{ tier.sub }}</div>
        <ul>
          <li v-for="f in tier.features" :key="f">{{ f }}</li>
        </ul>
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

.pricing {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
  margin: 24px 0 56px;
}

.price {
  background: var(--panel);
  border: 1px solid #1e2230;
  border-radius: 16px;
  padding: 24px;
  text-align: center;
}

.price.pro {
  border-color: var(--accent);
}

.price h3 {
  margin: 0 0 4px;
  font-size: 18px;
}

.price .amt {
  font-size: 36px;
  font-weight: 700;
  margin: 8px 0;
}

.price .samt {
  color: var(--muted);
  font-size: 14px;
}

.price ul {
  list-style: none;
  padding: 0;
  margin: 16px 0 0;
  font-size: 14px;
  color: var(--muted);
}

.price ul li {
  padding: 4px 0;
}
</style>
