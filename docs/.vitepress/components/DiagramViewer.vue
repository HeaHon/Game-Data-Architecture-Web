<script setup lang="ts">
import { computed, ref } from 'vue'

type DiagramKey = 'initial' | 'scope' | 'container' | 'holder' | 'evolution' | 'future' | 'cards' | 'combat'
type Summary = { title: string; intent: string; nodes: string[]; detail: string; branch?: string }
const props = defineProps<{ diagram: DiagramKey }>()
const catalog: Record<DiagramKey, Summary> = {
  initial: {
    title: '초기 GameDatabaseManager',
    intent: 'Scope를 통한 전역·영속·로컬 상태 분리',
    nodes: ['GameDatabaseManager', 'StaticRoot / Persistent / Scope 인덱스', 'DataScope', '상태 딕셔너리 / Addressable 자원'],
    detail: '관리자가 여러 Scope를 관리하며, Scope는 문자열 키 상태와 Addressable 자원에 접근합니다.',
    branch: 'StaticRoot와 Persistent는 별도의 관리 경로이며, 최종 로컬 상태는 DataScope에서 관리합니다.'
  },
  scope: {
    title: '계층형 DataScope',
    intent: 'Scope 계층에서 상태와 자원의 수명을 함께 관리',
    nodes: ['Parent Scope', 'Child Scope', '로컬 상태', 'Addressable · Pool · NativeMemory'],
    detail: '자식 Scope가 상태와 각 자원 컨테이너를 직접 소유합니다.',
    branch: '로컬 상태와 세 종류의 자원은 자식 Scope 아래에서 병렬로 관리합니다.'
  },
  container: {
    title: '등록형 Container',
    intent: 'Scope 수명 조정과 자원 구현의 역할 분리',
    nodes: ['DataScope', '타입별 IScopeContainer 등록', 'State · Addressable · Pool · NativeMemory', '자식 및 등록 컨테이너 정리'],
    detail: 'Scope는 타입별 컨테이너를 등록하고, 종료 시 자식과 등록 컨테이너의 수명을 관리합니다.',
    branch: '여러 컨테이너가 같은 레지스트리에 등록됩니다. 종료는 등록의 역순을 따릅니다.'
  },
  holder: {
    title: 'Holder / Handle',
    intent: '상태 교체 이후에도 소비자의 접근 경로를 유지',
    nodes: ['Consumer', 'Handle (비소유 접근)', 'Holder (안정된 간접 참조)', '현재 State'],
    detail: '원본 상태를 바꿔도 Holder를 유지해 기존 Handle이 새 상태를 조회하도록 합니다.',
    branch: '상태 삭제 시 Holder가 무효화되며, 이전 Handle이 자동으로 되살아나는 것은 아닙니다.'
  },
  evolution: {
    title: '아키텍처 발전 과정',
    intent: '문제와 제약에 따라 설계를 점진적으로 변경',
    nodes: ['2026.09 · 초기 관리자', '2026.10 · 계층형 DataScope', '2026.12 · 등록형 Container', '2026.12 · Holder / Handle'],
    detail: '한 단계에서 모든 것을 해결한 것이 아니라, 소유권과 참조 안정성 문제를 순차적으로 다뤘습니다.'
  },
  future: {
    title: '독립 프레임워크 구상',
    intent: '미구현 제안: DI · Data · Resource를 독립화',
    nodes: ['Game Application', 'Composition Root', 'DI · Data · Resource', '기본 .NET / Unity API'],
    detail: 'Composition Root에서 필요한 프레임워크를 연결하고, 프레임워크 간 직접 의존은 피하도록 설계합니다.',
    branch: 'DI, Data, Resource는 같은 층에 있는 별개 프레임워크입니다. 구현 검증 전 설계입니다.'
  },
  cards: {
    title: 'Data-Driven Card',
    intent: '카드 정의와 실행 로직 분리',
    nodes: ['JSON Template', 'CardFactory / CardInstance', 'ON_PLAY · CardEffectProcessor', 'Action Handler · CombatPipeline'],
    detail: '등급에 따라 카드 변수를 확정하고, 트리거에서 액션 핸들러를 호출하여 전투 효과를 큐에 넣습니다.',
    branch: '여기 표시한 중립 카드 예시는 실제 게임 JSON을 복사한 것이 아닙니다.'
  },
  combat: {
    title: 'Combat Pipeline',
    intent: '효과의 수정, 취소, 적용, 사후 통지를 일관된 순서로 처리',
    nodes: ['Card / Status → CombatActionQueue', 'Source Outgoing Modifier', 'Target Incoming → Global Modifier', '취소 검사 → Apply → Notify'],
    detail: '큐에서 효과를 꺼내 Source, Target, Global Modifier 순으로 반영한 뒤 취소 여부를 검사합니다.',
    branch: '취소되면 Apply / 사후 통지를 건너뛰고, 취소되지 않을 때만 효과를 적용하고 알립니다.'
  }
}
const current = computed(() => catalog[props.diagram])
const path = computed(() => '/Game-Data-Architecture-Web/diagrams/' + props.diagram + '.svg')
const detailed = ref(false)
const zoom = ref(100)
const viewport = ref<HTMLDivElement | null>(null)
const dragging = ref(false)
const dimensions: Record<DiagramKey, number> = {
  initial: 882, scope: 1152, container: 1152, holder: 1318,
  evolution: 1318, future: 882, cards: 480, combat: 612
}
const imageWidth = computed(() => Math.round(dimensions[props.diagram] * zoom.value / 100))
let pointerId: number | null = null
let originX = 0
let originY = 0
let originScrollLeft = 0
let originScrollTop = 0

function changeZoom(amount: number) {
  zoom.value = Math.min(250, Math.max(50, zoom.value + amount))
}
function resetView() {
  zoom.value = 100
  if (viewport.value) {
    viewport.value.scrollLeft = 0
    viewport.value.scrollTop = 0
  }
}
function startDrag(event: PointerEvent) {
  if (event.pointerType !== 'mouse' || event.button !== 0 || !viewport.value) return
  pointerId = event.pointerId
  originX = event.clientX
  originY = event.clientY
  originScrollLeft = viewport.value.scrollLeft
  originScrollTop = viewport.value.scrollTop
  dragging.value = true
  viewport.value.setPointerCapture(event.pointerId)
  event.preventDefault()
}
function moveDrag(event: PointerEvent) {
  if (!dragging.value || pointerId !== event.pointerId || !viewport.value) return
  viewport.value.scrollLeft = originScrollLeft - (event.clientX - originX)
  viewport.value.scrollTop = originScrollTop - (event.clientY - originY)
}
function stopDrag(event: PointerEvent) {
  if (pointerId !== event.pointerId) return
  if (viewport.value?.hasPointerCapture(event.pointerId))
    viewport.value.releasePointerCapture(event.pointerId)
  pointerId = null
  dragging.value = false
}
function loseCapture() {
  pointerId = null
  dragging.value = false
}
</script>

<template>
  <section class="diagram-viewer" :aria-label="current.title + ' 구조도'">
    <header class="diagram-head">
      <div>
        <span class="diagram-eyebrow">ARCHITECTURE OVERVIEW</span>
        <h3>{{ current.title }}</h3>
        <p>{{ current.intent }}</p>
      </div>
      <div class="diagram-controls" role="group" aria-label="다이어그램 보기 방식">
        <button type="button" :class="{selected: !detailed}" :aria-pressed="!detailed" @click="detailed=false">핵심 흐름</button>
        <button type="button" :class="{selected: detailed}" :aria-pressed="detailed" @click="detailed=true">전체 구조도</button>
      </div>
    </header>

    <div v-if="!detailed" class="diagram-summary">
      <ol class="diagram-steps">
        <li v-for="(item, index) in current.nodes" :key="index">
          <span class="diagram-index">{{ String(index+1).padStart(2, '0') }}</span>
          <strong>{{ item }}</strong>
        </li>
      </ol>
      <p class="diagram-description">{{ current.detail }}</p>
      <div v-if="current.branch" class="diagram-branch"><strong>관계 / 분기</strong><span>{{ current.branch }}</span></div>
    </div>

    <div v-else class="diagram-full">
      <div class="diagram-toolbar">
        <span>마우스로 드래그하여 이동 · 터치/키보드는 스크롤</span>
        <div class="diagram-zoom" role="group" aria-label="다이어그램 배율">
          <button type="button" aria-label="축소"  :disabled="zoom<=50" @click="changeZoom(-25)">−</button>
          <output>{{ zoom }}%</output>
          <button type="button" aria-label="확대" :disabled="zoom>=250" @click="changeZoom(25)">+</button>
          <button type="button" class="reset-button" aria-label="100% 배율로 초기화" @click="resetView">초기화</button>
        </div>
      </div>
      <div ref="viewport" class="diagram-scroll" :class="{ dragging }" tabindex="0" aria-label="확대 가능한 구조도, 마우스 드래그 또는 방향키로 이동" @pointerdown="startDrag" @pointermove="moveDrag" @pointerup="stopDrag" @pointercancel="stopDrag" @lostpointercapture="loseCapture">
        <img :src="path" :alt="current.title + ' 전체 노드와 연결 관계'" :style="{width: imageWidth + 'px'}" loading="lazy" draggable="false" />
      </div>
      <a class="diagram-original" :href="path" target="_blank" rel="noopener noreferrer">원본 SVG 큰 화면에서 열기 ↗</a>
    </div>
  </section>
</template>

<style scoped>
.diagram-viewer { margin: 1.5rem 0 2rem; border: 1px solid var(--vp-c-divider); border-radius: 16px; overflow: hidden; background: var(--vp-c-bg); }
.diagram-head { display:flex; justify-content:space-between; align-items:center; gap:18px; padding:20px 22px; flex-wrap:wrap; background:var(--vp-c-bg-soft); }
.diagram-eyebrow { color:var(--vp-c-brand-1); font-size:.66rem; font-weight:700; letter-spacing:.15em; }
.diagram-head h3 { margin:6px 0 0; font-size:1.13rem; }
.diagram-head p { font-size:.77rem; color:var(--vp-c-text-2); margin:6px 0 0; line-height:1.6; }
.diagram-controls { display:flex; gap:4px; border:1px solid var(--vp-c-divider); border-radius:9px; padding:4px; background:var(--vp-c-bg); }
.diagram-controls button { border:0; padding:9px 11px; font-size:.77rem; border-radius:6px; color:var(--vp-c-text-2); cursor:pointer; white-space:nowrap; }
.diagram-controls button.selected { color:var(--vp-c-brand-1); background:var(--vp-c-brand-soft); font-weight:700; }
.diagram-summary { padding:24px; }
.diagram-steps { counter-reset:none; display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:12px; list-style:none; margin:0; padding:0; }
.diagram-steps li { position:relative; min-height:84px; border:1px solid var(--vp-c-divider); border-radius:10px; background:var(--vp-c-bg-soft); padding:14px 14px 14px 52px; display:flex; align-items:center; }
.diagram-steps li strong { line-height:1.55; font-size:.84rem; overflow-wrap:anywhere; color:var(--vp-c-text-1); }
.diagram-index { position:absolute; top:14px; left:13px; font-size:.7rem; padding:4px 5px; background:var(--vp-c-brand-soft); border-radius:5px; color:var(--vp-c-brand-1); font-weight:800; }
.diagram-description { margin:17px 0 0; line-height:1.75; font-size:.85rem; }
.diagram-branch { display:flex; gap:12px; padding:13px 15px; margin-top:12px; border-left:3px solid var(--vp-c-brand-1); background:var(--vp-c-bg-soft); border-radius:0 8px 8px 0; font-size:.78rem; line-height:1.75; }
.diagram-branch strong { color:var(--vp-c-brand-1); flex-shrink:0; }
.diagram-full { padding:16px; }
.diagram-toolbar { display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin:0 0 12px; font-size:.75rem; color:var(--vp-c-text-2); }
.diagram-zoom { display:flex; gap:8px; align-items:center; }
.diagram-zoom button { border:1px solid var(--vp-c-divider); background:var(--vp-c-bg-soft); width:34px; height:34px; border-radius:8px; cursor:pointer; color:var(--vp-c-text-1); font-size:1.1rem; }
 .diagram-zoom button:disabled { opacity:.4; cursor:default; }
.diagram-zoom .reset-button { width:auto; font-size:.73rem; padding:0 10px; }
.diagram-zoom output { min-width:48px; text-align:center; font-variant-numeric:tabular-nums; }
.diagram-scroll { max-height:620px; min-height:240px; overflow:auto; border:1px solid var(--vp-c-divider); border-radius:12px; background:#0f172a; cursor:grab; touch-action:pan-x pan-y; overscroll-behavior:contain; }
.diagram-scroll.dragging { cursor:grabbing; user-select:none; }
.diagram-scroll img { display:block; max-width:none; min-width:0; height:auto; margin:0; pointer-events:none; user-select:none; }
.diagram-original { display:inline-block; margin-top:12px; font-size:.79rem; font-weight:600; }
button:focus-visible, a:focus-visible, .diagram-scroll:focus-visible { outline:2px solid var(--vp-c-brand-1); outline-offset:2px; }
@media(max-width:640px){
 .diagram-head { padding:15px; }
 .diagram-controls { width:100%; }
 .diagram-controls button { flex:1; }
 .diagram-summary { padding:14px; }
 .diagram-steps { grid-template-columns:1fr; gap:8px; }
 .diagram-steps li { min-height:63px; padding:12px 12px 12px 49px; }
 .diagram-branch { flex-direction:column; gap:3px; }
 .diagram-full { padding:10px; }
}
@media(prefers-reduced-motion:reduce){ .diagram-viewer * { scroll-behavior:auto; } }
</style>