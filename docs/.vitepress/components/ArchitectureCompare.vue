<script setup lang="ts">
import { computed, ref } from 'vue'
const stages = [
  { id:'initial', title:'01 · 초기 관리자', date:'2026.09',
    owner:'GameDatabaseManager가 StaticRoot / Persistent / 활성 Scope를 관리',
    access:'문자열 키 기반 상태 조회와 가변 객체 직접 접근',
    life:'초기 DataScope와 관리자가 자원 및 수명을 관리',
    limit:'문자열 키 결합과 외부의 오래된 참조 문제가 남음',
    file:'01-initial-manager/original/GameDatabaseManager.cs' },
  { id:'scope', title:'02 · DataScope 확장', date:'2026.10',
    owner:'계층형 Scope 내부에 상태와 Addressable / Pool 자원을 직접 보유',
    access:'Scope API를 통한 상태·자원 조회와 부모 범위 탐색',
    life:'Scope의 자식 관계와 IDisposable을 이용해 정리',
    limit:'Scope가 각 구체 자원 구현에 결합',
    file:'02-data-scope/original/DataScope.cs' },
  { id:'container', title:'03 · 등록형 Container', date:'2026.12',
    owner:'IScopeContainer와 상태·풀·리소스별 컨테이너로 책임 분리',
    access:'타입 기반 컨테이너 등록·조회',
    life:'소유권 중복 방지와 등록 순서 역순 해제',
    limit:'메인 스레드 계약 및 전역 소유권 추적 검토 필요',
    file:'03-registered-container/original/DataScope.cs' },
  { id:'holder', title:'04 · Holder / Handle', date:'2026.12',
    owner:'컨테이너가 Holder와 원본 상태 소유, Handle은 접근 경로',
    access:'Handle을 통해 현재 Holder의 상태를 간접 조회',
    life:'교체 시 Holder 유지, 제거 시 Holder 무효화',
    limit:'일부 기존 Handle API는 내부 객체를 직접 반환할 수 있음',
    file:'04-holder-handle/original/StateHolder.cs' }
]
type Stage = typeof stages[number]
const before = ref('initial')
const after = ref('holder')
const left = computed<Stage>(()=>stages.find(s=>s.id===before.value)!)
const right = computed<Stage>(()=>stages.find(s=>s.id===after.value)!)
const fields = [
  { label:'데이터 소유권', key:'owner' },
  { label:'외부 접근', key:'access' },
  { label:'생명주기', key:'life' },
  { label:'남은 한계', key:'limit' }
] as const
const href = (s:Stage) => 'https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/'+s.file
</script>
<template>
  <section class="arch-compare" aria-label="개발 단계 아키텍처 비교">
    <div class="comparison-intro"><strong>아키텍처 두 시점 비교</strong><span>실제 Git 스냅샷 기반 · 성능 비교 아님</span></div>
    <div class="selectors">
      <label>기준 시점<select v-model="before"><option v-for="s in stages" :key="s.id" :value="s.id">{{s.title}}</option></select></label>
      <label>비교 시점<select v-model="after"><option v-for="s in stages" :key="s.id" :value="s.id">{{s.title}}</option></select></label>
    </div>
    <div class="comparison-head"><div><strong>{{left.title}}</strong><small>{{left.date}}</small></div><div><strong>{{right.title}}</strong><small>{{right.date}}</small></div></div>
    <div v-for="field in fields" :key="field.key" class="comparison-row">
      <strong>{{field.label}}</strong>
      <div class="comparison-values"><p>{{left[field.key]}}</p><p>{{right[field.key]}}</p></div>
    </div>
    <div class="comparison-links"><a :href="href(left)" target="_blank" rel="noopener noreferrer">기준 원본 열기 ↗</a><a :href="href(right)" target="_blank" rel="noopener noreferrer">비교 원본 열기 ↗</a></div>
    <p class="comparison-note">초기 On-The-Rock 관리자에도 이미 DataScope가 존재합니다. 각 시점의 의도·제약을 정리한 설명이며 구현의 완전성이나 성능 우위를 증명하지 않습니다.</p>
  </section>
</template>
<style scoped>
.arch-compare{border:1px solid var(--vp-c-divider);border-radius:14px;padding:22px;margin:24px 0}
.comparison-intro{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center}
.comparison-intro>strong{font-size:1.13rem}.comparison-intro span,.comparison-note{font-size:.75rem;color:var(--vp-c-text-2)}
.selectors,.comparison-head,.comparison-values,.comparison-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.selectors{margin:18px 0}.selectors label{font-size:.75rem;font-weight:600;display:flex;flex-direction:column;gap:6px}
select{width:100%;color:var(--vp-c-text-1);background:var(--vp-c-bg-soft);border:1px solid var(--vp-c-divider);border-radius:7px;padding:10px;font:inherit}
.comparison-head{background:var(--vp-c-bg-soft);border-radius:8px 8px 0 0;padding:12px}
.comparison-head>div{display:flex;flex-direction:column;gap:4px}.comparison-head small{color:var(--vp-c-text-2)}
.comparison-row{border-top:1px solid var(--vp-c-divider);padding:12px 0 0}.comparison-row>strong{font-size:.74rem;color:var(--vp-c-brand-1)}
.comparison-values p{font-size:.82rem;line-height:1.65;margin:7px 0 12px}
.comparison-links a{font-size:.8rem}.comparison-note{line-height:1.7;margin:18px 0 0}
@media(max-width:610px){.arch-compare{padding:14px}.selectors{grid-template-columns:1fr}.comparison-values{gap:10px}.comparison-values p{font-size:.75rem}}
</style>