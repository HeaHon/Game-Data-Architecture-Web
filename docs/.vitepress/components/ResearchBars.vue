<script setup lang="ts">
const rows = [
  { name: 'Optimized C# Collection', ms: 0.0186, mark: 'collection' },
  { name: 'C# Collection', ms: 0.0258, mark: 'collection' },
  { name: 'SQLite Native', ms: 0.437, mark: 'sqlite' },
  { name: 'LiteDB', ms: 16.4447, mark: 'lite' }
]
const max = Math.max(...rows.map(x => x.ms))
</script>
<template>
  <div class="chart" aria-label="S100 C3 혼합 명령 P95 지연 시간 비교">
    <p class="caption">Mixed-path P95 · S100 / C3 / 64 active entities / 20 commands per tick / n=8</p>
    <div v-for="r in rows" :key="r.name" class="line">
      <div class="meta"><strong>{{ r.name }}</strong><span>{{ r.ms.toFixed(4) }} ms</span></div>
      <div class="track"><div class="bar" :class="r.mark" :style="{ width: `${Math.max((r.ms / max) * 100, .5)}%` }"></div></div>
    </div>
    <p class="note">비교를 위해 동일한 가로 축(0–16.4447ms)을 사용합니다. 작은 값은 시각적으로 매우 짧게 표시됩니다. n=8의 P95는 안정적인 장기 지연 추정치가 아닙니다.</p>
  </div>
</template>
<style scoped>
.chart{border:1px solid var(--vp-c-divider);border-radius:14px;padding:20px;margin:20px 0}.caption{font-size:.78rem;color:var(--vp-c-text-2);margin:0 0 20px}.line{margin:14px 0}.meta{display:flex;justify-content:space-between;gap:14px;font-size:.84rem;margin-bottom:7px}.meta span{font-variant-numeric:tabular-nums}.track{height:13px;border-radius:5px;background:var(--vp-c-bg-soft);overflow:hidden}.bar{height:100%;border-radius:5px;background:#7b8795}.bar.sqlite{background:#2986ab}.bar.lite{background:#be8b54}.note{font-size:.76rem;color:var(--vp-c-text-2);line-height:1.7;margin:20px 0 0}
</style>
