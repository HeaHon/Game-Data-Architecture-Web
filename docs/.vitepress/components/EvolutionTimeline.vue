<script setup lang="ts">
import { computed, ref } from 'vue'

const stage = ref(3)
const stages = [
  {
    title: '초기 관리자', date: '2026.09', issue: '전역 접근과 로컬 상태를 한 경로에서 관리',
    design: 'GameDatabaseManager가 StaticRoot · Persistent · 활성 Scope를 생성하고 관리',
    tradeoff: '문자열 키 및 가변 상태 객체 직접 참조. 이 단계의 코드는 이미 Scope를 포함함.',
    code: 'GameDatabaseManager.cs',
    url: 'https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/01-initial-manager/original/GameDatabaseManager.cs'
  },
  {
    title: 'DataScope 확장', date: '2026.10', issue: '자원 종류 증가와 생명주기 정리',
    design: '계층형 Scope 내부에 Addressable, ObjectPool, NativeMemory 등을 직접 보유',
    tradeoff: 'Scope가 구체 자원 구현에 결합됨. 이후 구조와 동일한 상태가 아님.',
    code: 'DataScope.cs',
    url: 'https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/02-data-scope/original/DataScope.cs'
  },
  {
    title: '등록형 Container', date: '2026.12', issue: 'Scope의 책임과 컨테이너의 소유권이 혼재',
    design: 'IScopeContainer 등록, 중복 소유 거절, 등록 역순 종료, Scope는 수명 조정',
    tradeoff: '메인 스레드 사용 계약. 정적 전역 소유권 목록에 대한 개선 여지.',
    code: 'IScopeContainer.cs',
    url: 'https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/03-registered-container/original/IScopeContainer.cs'
  },
  {
    title: 'Holder / Handle', date: '2026.12', issue: '상태 교체 후 소비자가 오래된 객체를 계속 참조',
    design: 'Holder를 유지하며 원본 교체, 삭제 시 Holder 무효화, 접근은 Handle을 통함',
    tradeoff: '기존 API의 모든 가변 참조 노출을 제거한 것은 아님.',
    code: 'StateHolder.cs',
    url: 'https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/04-holder-handle/original/StateHolder.cs'
  }
]
const active = computed(() => stages[stage.value])
</script>

<template>
  <section class="evolution-panel" aria-label="아키텍처 발전 과정 인터랙티브 탐색">
    <div class="stage-tabs" role="tablist" aria-label="개발 단계 선택">
      <button v-for="(s, i) in stages" :key="i" type="button" role="tab" :aria-selected="stage === i" :class="['stage-tab', { selected: stage === i }]" @click="stage = i">
        <small>{{ s.date }}</small><span>{{ s.title }}</span>
      </button>
    </div>
    <div class="stage-detail" role="tabpanel">
      <div class="eyebrow">DEVELOPMENT STAGE {{ String(stage + 1).padStart(2, '0') }}</div>
      <h3>{{ active.title }}</h3>
      <div class="detail-grid">
        <div><strong>문제</strong><p>{{ active.issue }}</p></div>
        <div><strong>구조</strong><p>{{ active.design }}</p></div>
        <div><strong>한계</strong><p>{{ active.tradeoff }}</p></div>
      </div>
      <a class="source-link" :href="active.url" target="_blank" rel="noopener noreferrer">{{ active.code }} — GitHub 원본 ↗</a>
    </div>
  </section>
</template>

<style scoped>
.evolution-panel { margin: 22px 0 30px; border: 1px solid var(--vp-c-divider); border-radius: 14px; overflow: hidden; }
.stage-tabs { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); background: var(--vp-c-bg-soft); padding: 10px; gap: 8px; }
.stage-tab { border-radius: 9px; border: 1px solid transparent; background: transparent; cursor: pointer; padding: 12px 7px; text-align: center; color: var(--vp-c-text-2); display: flex; gap: 5px; flex-direction: column; }
.stage-tab small { font-size: .68rem; }
.stage-tab span { font-size: .83rem; font-weight: 600; }
.stage-tab:hover { background: var(--vp-c-bg); }
.stage-tab.selected { background: var(--vp-c-bg); border-color: var(--vp-c-brand-1); color: var(--vp-c-text-1); }
.stage-detail { padding: 24px; }
.stage-detail h3 { font-size: 1.25rem; margin: 8px 0 22px; }
.eyebrow { font-size: .7rem; color: var(--vp-c-brand-1); letter-spacing: .14em; font-weight: 700; }
.detail-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 14px; }
.detail-grid strong { font-size: .77rem; color: var(--vp-c-text-2); }
.detail-grid p { font-size: .88rem; line-height: 1.7; margin: 8px 0 0; }
.source-link { display: inline-block; margin-top: 22px; font-size: .85rem; font-weight: 600; }
@media(max-width:690px) { .stage-tabs{grid-template-columns:repeat(2,minmax(0,1fr))} .detail-grid{grid-template-columns:1fr;gap:16px} .stage-detail{padding:18px} }
</style>
