<script setup lang="ts">
import { computed, ref } from 'vue'

type Step = {
  name: string
  actor: string
  description: string
  source: string
  file: string
}
const steps: Step[] = [
  { name:'JSON 정의', actor:'Card Template', description:'ON_PLAY 트리거와 DEAL_DAMAGE 액션의 amount 변수명을 읽습니다.', source:'중립 공개 예시', file:'' },
  { name:'변수 확정', actor:'CardFactory / CardInstance', description:'선택한 등급에 따라 damage 값을 확정하여 카드 인스턴스에 보관합니다.', source:'CardFactory.cs', file:'05-data-driven/original/CardFactory.cs' },
  { name:'트리거 처리', actor:'CardEffectProcessor', description:'ON_PLAY 트리거를 찾아 조건을 평가하고 액션 배열을 순회합니다.', source:'CardEffectProcessor.cs', file:'05-data-driven/original/CardEffectProcessor.cs' },
  { name:'핸들러 조회', actor:'CardActionHandlerRegistry', description:'DEAL_DAMAGE 액션 타입에 등록된 핸들러를 찾습니다.', source:'CardActionHandlerRegistry.cs', file:'05-data-driven/original/CardActionHandlerRegistry.cs' },
  { name:'효과 큐 등록', actor:'DealDamageCardActionHandler', description:'ResolveValue로 damage를 해석하고 DamageEffect를 만들어 CombatPipeline.Enqueue에 전달합니다.', source:'DealDamageCardActionHandler.cs', file:'05-data-driven/original/DealDamageCardActionHandler.cs' },
  { name:'Modifier / 취소', actor:'CombatProcessor', description:'Source Outgoing → Target Incoming → Global Modifier 순으로 처리하고 IsCancelled를 검사합니다.', source:'CombatProcessor.cs', file:'06-combat/original/CombatProcessor.cs' },
  { name:'적용 / 알림', actor:'CombatEffect.Apply', description:'취소되지 않았다면 효과를 적용하고 사후 이벤트를 알립니다. 실제 HP 변화량은 여기서 계산하지 않습니다.', source:'CombatProcessor.cs', file:'06-combat/original/CombatProcessor.cs' }
]
const grade = ref(1)
const selected = ref(0)
const values = [5, 10, 15]
const damage = computed(() => values[grade.value - 1])
const template = {
  id:'DEMO_001', name:'Example Strike', cost:1, cardType:'ATTACK',
  variable_definitions: { damage: { type:'int', grade_1:5, grade_2:10, grade_3:15 } },
  triggers:[{ event:'ON_PLAY', actions:[{ type:'DEAL_DAMAGE', target:'TARGET', amount:'damage' }] }]
}
const trace = computed(() => [
  { template_id:template.id, trigger:template.triggers[0].event, amount_token:'damage' },
  { instance_grade:grade.value, resolved_variables:{ damage:damage.value } },
  { matched_event:'ON_PLAY', condition:'none', action_count:1 },
  { requested_type:'DEAL_DAMAGE', handler:'DealDamageCardActionHandler' },
  { raw_damage:damage.value, assumed_effect_multiplier:1, enqueued_base_damage:damage.value, target:'TARGET' },
  { modifier_order:['source','target','global'], is_cancelled:'unknown at runtime', modified_damage:'unknown at runtime' },
  { apply:'only if not cancelled', actual_hp_delta:'not simulated', notifications:'after successful application' }
])
const active = computed(() => steps[selected.value])
const sourceUrl = computed(() => active.value.file ? 'https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/' + active.value.file : 'https://github.com/HeaHon/Game-Data-Architecture/blob/main/samples/cards/demo-card.json')
</script>

<template>
  <section class="flow-demo" aria-label="카드 데이터에서 전투 효과까지 처리 흐름 탐색">
    <header class="flow-header">
      <div><p class="flow-eyebrow">DATA → ACTION → COMBAT</p><h3>카드 효과 처리 흐름</h3></div>
      <div class="flow-grades" role="group" aria-label="설명용 카드 등급 선택">
        <button v-for="g in [1,2,3]" :key="g" type="button" :class="{ active: grade === g }" :aria-pressed="grade === g" @click="grade = g">Grade {{g}}</button>
      </div>
    </header>
    <div class="flow-overview">
      <div><span>DEMO_001 · Example Strike</span><strong>{{damage}}</strong><small>선택 등급의 기본 피해 변수</small></div>
      <div><span>ON_PLAY</span><strong>DEAL_DAMAGE</strong><small>실제 HP 피해량이 아닌 액션 정의</small></div>
    </div>
    <div class="flow-steps" role="group" aria-label="처리 단계">
      <button v-for="(step,i) in steps" :key="step.name" type="button" :class="{active:selected === i}" :aria-pressed="selected === i" @click="selected=i">
        <small>{{String(i+1).padStart(2,'0')}}</small><span>{{step.name}}</span>
      </button>
    </div>
    <div class="flow-detail" aria-live="polite">
      <div class="flow-meta">STEP {{String(selected+1).padStart(2,'0')}} / {{steps.length}}</div>
      <h4>{{active.actor}}</h4>
      <p>{{active.description}}</p>
      <div class="flow-panel">
        <div><strong>단계별 데이터 예시</strong><span>중립 예제에 대한 설명용 추적</span></div>
        <pre><code>{{JSON.stringify(trace[selected],null,2)}}</code></pre>
      </div>
      <div class="flow-actions">
        <a :href="sourceUrl" rel="noopener noreferrer" target="_blank">출처: {{active.source}} ↗</a>
        <div>
          <button type="button" :disabled="selected===0" @click="selected--">이전</button>
          <button type="button" :disabled="selected===steps.length-1" @click="selected++">다음 단계 →</button>
        </div>
      </div>
    </div>
    <p class="flow-note">교육용 정적 추적입니다. Unity C# 런타임을 실행하지 않으며, 실제 효과 배율·상태이상·유물 Modifier·취소·HP 적용 결과는 계산하지 않습니다. 예시의 EffectMultiplier=1은 설명을 위한 가정입니다.</p>
  </section>
</template>

<style scoped>
.flow-demo{margin:24px 0;border:1px solid var(--vp-c-divider);border-radius:16px;overflow:hidden}
.flow-header{padding:20px 22px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px}
.flow-eyebrow{margin:0;font-size:.69rem;letter-spacing:.14em;color:var(--vp-c-brand-1);font-weight:700}
.flow-header h3{margin:5px 0 0;font-size:1.18rem}
.flow-grades{display:flex;gap:6px}
.flow-grades button,.flow-actions button{border:1px solid var(--vp-c-divider);background:var(--vp-c-bg-soft);padding:8px 11px;border-radius:8px;cursor:pointer;font-size:.78rem;color:var(--vp-c-text-1)}
.flow-grades button.active{border-color:var(--vp-c-brand-1);background:var(--vp-c-brand-soft);color:var(--vp-c-brand-1)}
.flow-actions button:disabled{opacity:.4;cursor:default}
.flow-overview{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 22px 20px}
.flow-overview>div{padding:18px;background:var(--vp-c-bg-soft);border-radius:10px;display:flex;flex-direction:column;gap:6px;min-width:0}
.flow-overview span,.flow-overview small{color:var(--vp-c-text-2);font-size:.74rem}
.flow-overview strong{font-size:1.5rem;color:var(--vp-c-brand-1)}
.flow-steps{background:var(--vp-c-bg-soft);padding:12px;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px}
.flow-steps button{display:flex;flex-direction:column;gap:7px;align-items:flex-start;min-width:0;padding:9px 5px;border:1px solid transparent;border-radius:8px;text-align:left;cursor:pointer;color:var(--vp-c-text-2)}
.flow-steps button small{font-weight:700;color:var(--vp-c-brand-1)}
.flow-steps button span{font-size:.73rem;font-weight:600;line-height:1.4;overflow-wrap:anywhere}
.flow-steps button.active{background:var(--vp-c-bg);border-color:var(--vp-c-brand-1);color:var(--vp-c-text-1)}
.flow-detail{padding:22px}
.flow-meta{color:var(--vp-c-brand-1);font-size:.7rem;letter-spacing:.12em;font-weight:700}
.flow-detail h4{margin:7px 0 10px;font-size:1.14rem}
.flow-detail>p{font-size:.86rem;line-height:1.8;margin:0 0 18px}
.flow-panel{border-radius:10px;background:var(--vp-code-block-bg);overflow:hidden}
.flow-panel>div{padding:12px 14px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px}
.flow-panel strong{font-size:.79rem}.flow-panel span{font-size:.72rem;color:var(--vp-c-text-2)}
pre{margin:0;padding:0 14px 14px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.65;font-size:.8rem}
.flow-actions{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:18px}
.flow-actions>a{font-size:.79rem}.flow-actions>div{display:flex;gap:7px}
.flow-note{padding:0 22px 20px;font-size:.76rem;color:var(--vp-c-text-2);line-height:1.7;margin:0}
button:focus-visible,a:focus-visible{outline:2px solid var(--vp-c-brand-1);outline-offset:2px}
@media(max-width:760px){.flow-steps{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:500px){.flow-header{padding:16px}.flow-overview{margin:0 16px 16px}.flow-overview>div{padding:12px}.flow-overview strong{font-size:1.2rem}.flow-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.flow-detail{padding:16px}.flow-note{padding:0 16px 16px}.flow-actions{align-items:flex-start}}
</style>