<template>
  <div class="wrap">
    <header>
      <h1>lottie-mcp</h1>
      <p class="tag">
        Production-ready Lottie animations for AI agents. Describe what you want —
        get back a <code>.json</code> that drops straight into lottie-web,
        lottie-ios, lottie-android.
      </p>
      <span class="pill">MCP server · 6 presets · open source core</span>
    </header>

    <AnimationGrid />
    <ToolsSection />
    <PricingSection />
    <CtaSection />

    <footer>
      lottie-mcp · MIT · presets rendering-verified against lottie-web 5.12.2
    </footer>
  </div>
</template>

<style scoped>
header {
  padding: 56px 0 32px;
  text-align: center;
}

h1 {
  font-size: clamp(32px, 6vw, 56px);
  margin: 0 0 12px;
  letter-spacing: -0.02em;
  background: linear-gradient(120deg, var(--accent2), var(--accent));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.tag {
  color: var(--muted);
  font-size: 18px;
  max-width: 640px;
  margin: 0 auto;
}

.pill {
  display: inline-block;
  margin-top: 16px;
  padding: 6px 14px;
  border: 1px solid #2a2f3d;
  border-radius: 999px;
  font-size: 13px;
  color: var(--muted);
}

footer {
  text-align: center;
  color: var(--muted);
  font-size: 13px;
  padding: 32px 0 48px;
  border-top: 1px solid #1e2230;
}
</style>
