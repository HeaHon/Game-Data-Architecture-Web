<script setup lang="ts">
import { computed, ref } from 'vue'
const groups = [{"id":"01-initial-manager","label":"초기 관리자","files":["DataScope.cs","GameDatabaseManager.cs"]},{"id":"02-data-scope","label":"DataScope 확장","files":["DataScope.cs"]},{"id":"03-registered-container","label":"등록형 Container","files":["AddressableContainer.cs","DataScope.cs","GameStateContainer.cs","IScopeContainer.cs","ManagedObjectPoolContainer.cs","NativeMemoryContainer.cs"]},{"id":"04-holder-handle","label":"Holder / Handle","files":["LocalCardHandle.cs","StateHolder.cs","StateKey.cs"]},{"id":"05-data-driven","label":"Data-Driven Card","files":["CardActionHandlerRegistry.cs","CardEffectProcessor.cs","CardFactory.cs","CardInstance.cs","DealDamageCardActionHandler.cs","ICardActionHandler.cs"]},{"id":"06-combat","label":"Combat Pipeline","files":["CombatActionQueue.cs","CombatEffect.cs","CombatEffectContext.cs","CombatModifier.cs","CombatPipeline.cs","CombatProcessor.cs","DataModifier.cs","DataPipeline.cs"]}]
const selected = ref('all')
const query = ref('')
const results = computed(() => {
 const q = query.value.trim().toLocaleLowerCase()
 return groups.flatMap(group => selected.value !== 'all' && selected.value !== group.id ? [] : group.files
   .filter(file => file.toLocaleLowerCase().includes(q) || group.label.toLocaleLowerCase().includes(q))
   .map(file => ({
     group: group.label,
     file,
     url: 'https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/'+group.id+'/original/'+encodeURIComponent(file)
   })))
})
</script>
<template>
<section class="src-explorer" aria-label="원본 소스 검색">
 <header><div><small>ORIGINAL SOURCE INDEX</small><h3>원본 C# 소스 탐색</h3></div><strong>{{results.length}} / 26 files</strong></header>
 <div class="src-filter">
  <input v-model="query" type="search" autocomplete="off" aria-label="원본 파일 검색" placeholder="파일명 또는 시스템 검색..." />
  <select v-model="selected" aria-label="시스템 필터"><option value="all">전체 시스템</option><option v-for="g in groups" :key="g.id" :value="g.id">{{g.label}}</option></select>
 </div>
 <ul v-if="results.length" class="src-results">
  <li v-for="r in results" :key="r.url"><span><small>{{r.group}}</small><strong>{{r.file}}</strong></span><a :href="r.url" target="_blank" rel="noopener noreferrer" :aria-label="r.file+' 원본 열기'">원본 열기 ↗</a></li>
 </ul>
 <p v-else class="empty">검색 결과가 없습니다. 검색어 또는 필터를 변경해 주세요.</p>
 <p class="src-hint">총 26개 원본 파일을 기존 기술 자료 저장소에 연결합니다. 웹사이트에 원본을 재배포하거나 실시간 코드를 가져오지 않습니다.</p>
</section>
</template>
<style scoped>
.src-explorer{border:1px solid var(--vp-c-divider);border-radius:14px;padding:22px;margin:24px 0}
.src-explorer header{display:flex;justify-content:space-between;align-items:end;gap:12px;flex-wrap:wrap}
.src-explorer header small{color:var(--vp-c-brand-1);letter-spacing:.13em;font-size:.7rem;font-weight:700}
.src-explorer h3{margin:3px 0 0;font-size:1.14rem}.src-explorer header>strong{font-size:.8rem;color:var(--vp-c-text-2)}
.src-filter{display:grid;grid-template-columns:1.3fr 1fr;gap:9px;margin:18px 0}
.src-filter input,.src-filter select{width:100%;background:var(--vp-c-bg-soft);color:var(--vp-c-text-1);border:1px solid var(--vp-c-divider);border-radius:8px;padding:10px 12px;font:inherit;font-size:.85rem}
.src-results{list-style:none;margin:0;padding:0;max-height:510px;overflow:auto;border-top:1px solid var(--vp-c-divider)}
.src-results li{margin:0;display:flex;justify-content:space-between;align-items:center;gap:14px;border-bottom:1px solid var(--vp-c-divider);padding:13px 4px}
.src-results li span{display:flex;flex-direction:column;gap:5px;min-width:0}
.src-results li small{color:var(--vp-c-text-2);font-size:.72rem}
.src-results li strong{font-family:var(--vp-font-family-mono);font-size:.8rem;overflow-wrap:anywhere}
.src-results li a{font-size:.75rem;white-space:nowrap}.empty,.src-hint{font-size:.77rem;color:var(--vp-c-text-2);line-height:1.7}
@media(max-width:600px){.src-explorer{padding:14px}.src-filter{grid-template-columns:1fr}.src-results li a{font-size:.69rem}}
</style>