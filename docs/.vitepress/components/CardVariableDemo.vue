<script setup lang="ts">
import { computed, ref } from 'vue'

const grade = ref(1)
const damageTable = [5, 10, 15]
const damage = computed(() => damageTable[grade.value - 1])
const cardData = computed(() => ({
  id: 'DEMO_001',
  grade: grade.value,
  variable_definitions: { damage: { type: 'int', grade_1: 5, grade_2: 10, grade_3: 15 } },
  resolved_variables: { damage: damage.value },
  trigger: 'ON_PLAY',
  action: { type: 'DEAL_DAMAGE', target: 'TARGET', amount: damage.value }
}))
</script>
<template>
  <div class="demo">
    <div class="demo-header">
      <div><span class="eyebrow">ILLUSTRATIVE INTERPRETER</span><h3>등급별 변수 해결</h3></div>
      <div class="grade-select" role="group" aria-label="카드 등급">
        <button v-for="n in [1,2,3]" :key="n" type="button" :class="{ active: grade===n }" :aria-pressed="grade===n" @click="grade=n">Grade {{ n }}</button>
      </div>
    </div>
    <div class="demo-content">
      <div class="result"><span>Resolved damage</span><strong>{{ damage }}</strong><small>선택한 등급에 대응하는 고정 정의값</small></div>
      <pre><code>{{ JSON.stringify(cardData, null, 2) }}</code></pre>
    </div>
    <p class="notice">실제 팀 게임의 카드 데이터가 아닌 중립 JSON 예시입니다. 원본 CardFactory의 전체 실행이나 전투 시뮬레이션을 재현하지 않습니다.</p>
  </div>
</template>
<style scoped>
.demo{border:1px solid var(--vp-c-divider);border-radius:14px;margin:22px 0;overflow:hidden}
.demo-header{padding:20px;display:flex;justify-content:space-between;gap:15px;align-items:center;flex-wrap:wrap}
.demo-header h3{margin:5px 0 0;font-size:1.13rem}
.eyebrow{font-size:.7rem;letter-spacing:.11em;color:var(--vp-c-brand-1);font-weight:700}
.grade-select{display:flex;gap:6px}
button{padding:8px 10px;font-size:.73rem;border-radius:8px;border:1px solid var(--vp-c-divider);cursor:pointer}
button.active{background:var(--vp-c-brand-soft);border-color:var(--vp-c-brand-1);color:var(--vp-c-brand-1)}
.demo-content{display:grid;grid-template-columns:1fr 1.7fr;gap:12px;padding:0 20px 18px}.result{background:var(--vp-c-bg-soft);border-radius:10px;padding:20px;display:flex;flex-direction:column;justify-content:center;gap:11px}.result span{font-size:.8rem;color:var(--vp-c-text-2)}.result strong{font-size:3.7rem;color:var(--vp-c-brand-1)}.result small{font-size:.75rem;color:var(--vp-c-text-2)}pre{margin:0;background:var(--vp-code-block-bg);border-radius:10px;padding:15px;overflow:auto;font-size:.72rem;line-height:1.6}.notice{font-size:.75rem;color:var(--vp-c-text-2);margin:0;padding:0 20px 20px}
@media(max-width:650px){.demo-content{grid-template-columns:1fr}.result strong{font-size:2.6rem}}
</style>
