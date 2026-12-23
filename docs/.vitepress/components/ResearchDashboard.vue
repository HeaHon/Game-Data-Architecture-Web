<script setup lang="ts">
import { computed, ref } from 'vue'

type Metric = { name: string; ms: number }
type View = { id: string; title: string; context: string; sample: string; rows: Metric[]; note: string; budget?: boolean }
type Research = { id: string; title: string; question: string; scope: string; views: View[] }
const research: Research[] = [
  {
    id: 'B', title: 'B · Runtime', question: 'DB가 틱 단위 상태 갱신을 처리할 수 있는가?',
    scope: 'S100 · C3 · FixedV1 · 활성 엔티티 64 · 20 commands/tick',
    views: [
      { id: 'mixed', title: 'Mixed-path P95', context: '한 틱의 혼합 명령 처리 시간', sample: 'n=8 ticks',
        rows: [
          {name:'Optimized C# Collection',ms:0.0186},
          {name:'C# Collection',ms:0.0258},
          {name:'SQLite Native',ms:0.4370},
          {name:'LiteDB',ms:16.4447}
        ], note:'SQLite 8/8 측정 틱은 16.67ms 기준 안에 있었습니다. 다른 엔진·저장 방식과의 비교는 구조가 동일한 순수 엔진 비교가 아닙니다.', budget:true },
      { id: 'cold', title: 'Cold C02 조회', context: '넓은 조회 경로의 SQLite Native P95', sample: 'n=3',
        rows:[{name:'SQLite Native · Cold C02',ms:17.2717}],
        note:'단일 60Hz 예산 16.67ms를 초과한 반례입니다. Mixed-path와 다른 워크로드이므로 수치를 동일 그래프에서 비교하지 않습니다.', budget:true }
    ]
  },
  {
    id:'C',title:'C · Recovery',question:'트랜잭션·스냅숏·변경 이력을 사용해 복구할 수 있는가?',
    scope:'S100 · C3 · 깊이 2 · 3턴 · 4 commands/turn',
    views:[
      {id:'undo',title:'Undo P95',context:'체크포인트 취소(Undo)',sample:'n=6',
        rows:[{name:'C# DeepCopy',ms:5.8150},{name:'SQLite Snapshot',ms:0.9018},{name:'SQLite ChangeLog',ms:2.7158},{name:'LiteDB History',ms:3.7342}],
        note:'전략별 데이터 형식·저장 비용·메모리 점유 특성이 다릅니다. 미커밋 트랜잭션 rollback과 이 Undo는 별개입니다.'},
      {id:'redo',title:'Redo P95',context:'체크포인트 재적용(Redo)',sample:'n=6',
        rows:[{name:'C# DeepCopy',ms:5.4760},{name:'SQLite Snapshot',ms:0.6209},{name:'SQLite ChangeLog',ms:2.6735},{name:'LiteDB History',ms:3.7266}],
        note:'복구만 측정한 결과입니다. 아래 End-to-End Save/Load 수치와 혼동하면 안 됩니다.'},
      {id:'state',title:'StateOnly P95',context:'별도 End-to-End Save/Load 성능',sample:'Standalone Quick Run',
        rows:[{name:'Collection',ms:389.4229},{name:'SQLite Native',ms:655.3412},{name:'LiteDB',ms:2269.5461}],
        note:'전체 상태를 저장·재개방하는 별도 경로입니다. Undo/Redo만큼 빠르지 않습니다.'},
      {id:'history',title:'WithHistory P95',context:'변경 이력 포함 End-to-End Save/Load',sample:'Standalone Quick Run',
        rows:[{name:'Collection',ms:1500.1331},{name:'SQLite Native',ms:2360.0465},{name:'LiteDB',ms:6006.3227}],
        note:'이력 포함 전체 Save/Load의 비용을 표시합니다. 일반적인 게임 저장 시간이 이 값과 같다는 뜻은 아닙니다.'}
    ]
  },
  {
    id:'A',title:'A · Master',question:'마스터 데이터를 대량 적재하고 조건·관계 조회할 수 있는가?',
    scope:'C3 Master 19,800건 고정 · S1K 범위의 마스터 조회 결과',
    views:[
      {id:'bulk',title:'Bulk Load P95',context:'마스터 데이터 일괄 적재',sample:'P95 · ms',
        rows:[{name:'SQLite Native',ms:46.2294},{name:'SQLite ORM',ms:70.9028},{name:'LiteDB',ms:295.9639}],
        note:'마스터 데이터 적재 비용입니다. 게임의 1틱 예산 충족 여부를 의미하는 지표가 아닙니다.'},
      {id:'filter',title:'복합 조건 조회 P95',context:'마스터 데이터 조건 검색',sample:'P95 · ms',
        rows:[{name:'SQLite Native',ms:0.9066},{name:'SQLite ORM',ms:1.3571},{name:'LiteDB',ms:88.4740}],
        note:'저장 Shape·조회 구현 방식도 다를 수 있어 DB 엔진 성능 차이만으로 해석할 수 없습니다.'},
      {id:'relation',title:'관계 조회 P95',context:'관계가 있는 마스터 데이터 검색',sample:'P95 · ms',
        rows:[{name:'SQLite Native',ms:0.5333},{name:'SQLite ORM',ms:0.7492},{name:'LiteDB',ms:48.9602}],
        note:'동일 논리 데이터 기반이지만 물리 저장 Shape와 코드 경로의 차이를 통제한 순수 엔진 비교는 아닙니다.'},
      {id:'aggregate',title:'집계 P95',context:'마스터 데이터 집계 조회',sample:'P95 · ms',
        rows:[{name:'SQLite Native',ms:0.7126},{name:'SQLite ORM',ms:0.7793},{name:'LiteDB',ms:88.0714}],
        note:'단일 실행·지정 환경의 비교 사례이며 일반적인 DB 성능 순위가 아닙니다.'}
    ]
  }
]
const selectedResearch = ref('B')
const selectedMetric = ref('mixed')
const active = computed(() => research.find(r=>r.id===selectedResearch.value) ?? research[0])
const view = computed(() => active.value.views.find(v=>v.id===selectedMetric.value) ?? active.value.views[0])
const maxValue = computed(() => Math.max(1,...view.value.rows.map(r=>r.ms),view.value.budget ? 16.67:0))
const fmt = (v:number) => v.toFixed(4)
function chooseResearch(id:string) {
  selectedResearch.value = id
  selectedMetric.value = research.find(r=>r.id===id)?.views[0]?.id ?? ''
}
const progress = [
  {research:'A Master', s100:'30/30', s1k:'27/27'},
  {research:'B Runtime', s100:'84/84', s1k:'32/84'},
  {research:'C Recovery', s100:'37/37', s1k:'0/37'}
]
</script>

<template>
<section class="research-lab" aria-label="SQLiteMemoryEngine 연구 결과 탐색">
  <div class="lab-title">
    <div><p class="eyebrow">MEASURED DATA · 2026-12-22</p><h3>A / B / C 연구 대시보드</h3></div>
    <span class="run-tag">Run 20261222T153040Z-da4fb8</span>
  </div>
  <div class="research-tabs" role="group" aria-label="연구 분야 선택">
    <button v-for="r in research" :key="r.id" type="button" :class="{selected:selectedResearch===r.id}" :aria-pressed="selectedResearch===r.id" @click="chooseResearch(r.id)">{{r.title}}</button>
  </div>
  <div class="description"><strong>{{active.question}}</strong><p>{{active.scope}}</p></div>
  <div class="metric-controls" role="group" aria-label="측정 항목 선택">
    <button v-for="m in active.views" :key="m.id" type="button" :class="{selected:selectedMetric===m.id}" :aria-pressed="selectedMetric===m.id" @click="selectedMetric=m.id">{{m.title}}</button>
  </div>
  <div class="metric-panel" aria-live="polite">
    <div class="metric-heading"><div><h4>{{view.title}}</h4><p>{{view.context}}</p></div><span>{{view.sample}}</span></div>
    <div v-if="view.budget" class="budget-line">기준선: <strong>16.67 ms</strong> / 60Hz의 전체 틱 시간 예산 (게임 전체 성능 검증 아님)</div>
    <div v-for="item in view.rows" :key="item.name" class="bar-item">
      <div class="bar-label"><strong>{{item.name}}</strong><span>{{fmt(item.ms)}} ms <small v-if="view.budget">· {{(item.ms/16.67*100).toFixed(2)}}%</small></span></div>
      <div class="bar-track">
        <div class="bar-fill" :class="{over:view.budget && item.ms>16.67}" :style="{width: (item.ms/maxValue*100)+'%'}"></div>
        <div v-if="view.budget && maxValue>16.67" class="budget-marker" :style="{left:(16.67/maxValue*100)+'%'}"></div>
      </div>
    </div>
    <p class="chart-note">{{view.note}}</p>
    <p class="chart-note">가로 막대는 현재 선택 항목에만 공통 선형 축을 적용합니다. 값은 수치 레이블을 기준으로 읽어 주세요.</p>
  </div>
  <div class="progress-panel">
    <h4>실험 진행 범위</h4>
    <div class="progress-overview"><strong>210 / 299 Pass</strong><span>Timeout 1 · NotStarted 88 · Fail 0</span></div>
    <table><thead><tr><th>연구</th><th>S100</th><th>S1K</th></tr></thead><tbody><tr v-for="p in progress" :key="p.research"><td>{{p.research}}</td><td>{{p.s100}}</td><td>{{p.s1k}}</td></tr></tbody></table>
    <p class="chart-note">미측정 88건은 성공으로 취급하지 않습니다. S1K의 B 일부와 C 전체가 미완료입니다.</p>
  </div>
  <div class="links"><a href="https://github.com/HeaHon/Game-Data-Architecture/blob/main/docs/07-database-research.md" target="_blank" rel="noopener noreferrer">원본 측정 보고서 ↗</a><a href="https://github.com/HeaHon/Game-Data-Architecture/blob/main/docs/08-experiment-method.md" target="_blank" rel="noopener noreferrer">실험 방법·한계 ↗</a></div>
  <p class="research-disclaimer">단일 Windows PC / Unity Standalone Quick Run입니다. 소표본 P95, 저장 Shape·조회 경로 차이, 미완료 실험이 있으므로 결과를 장기 Tail Latency나 모든 게임에서의 DB 적합성으로 일반화할 수 없습니다.</p>
</section>
</template>

<style scoped>
.research-lab{margin:25px 0;border:1px solid var(--vp-c-divider);border-radius:16px;padding:21px}
.lab-title{display:flex;align-items:end;justify-content:space-between;gap:12px;flex-wrap:wrap}
.eyebrow{font-size:.68rem;letter-spacing:.14em;color:var(--vp-c-brand-1);font-weight:700;margin:0}
.lab-title h3{margin:6px 0 0;font-size:1.17rem}
.run-tag{font-family:var(--vp-font-family-mono);font-size:.65rem;color:var(--vp-c-text-2);overflow-wrap:anywhere}
.research-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:19px 0 12px}
.research-tabs button,.metric-controls button{padding:10px;border-radius:8px;border:1px solid var(--vp-c-divider);color:var(--vp-c-text-2);background:var(--vp-c-bg-soft);cursor:pointer;font-size:.8rem;text-align:center}
.research-tabs button.selected,.metric-controls button.selected{color:var(--vp-c-brand-1);border-color:var(--vp-c-brand-1);background:var(--vp-c-brand-soft);font-weight:700}
.description{padding:14px;background:var(--vp-c-bg-soft);border-radius:10px;font-size:.83rem}
.description p{margin:5px 0 0;color:var(--vp-c-text-2);line-height:1.6;font-size:.76rem}
.metric-controls{display:flex;gap:6px;flex-wrap:wrap;margin:16px 0}
.metric-controls button{padding:8px 11px;font-size:.73rem}
.metric-panel{border:1px solid var(--vp-c-divider);border-radius:10px;padding:16px}
.metric-heading{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}
.metric-heading h4{margin:0;font-size:1rem}.metric-heading p,.metric-heading>span{margin:4px 0 0;font-size:.73rem;color:var(--vp-c-text-2)}
.budget-line{font-size:.73rem;color:var(--vp-c-text-2);margin:13px 0;padding:9px;background:var(--vp-c-bg-soft);border-radius:6px}
.bar-item{margin:17px 0}.bar-label{display:flex;justify-content:space-between;gap:8px;font-size:.78rem;margin-bottom:7px;flex-wrap:wrap}
.bar-label span{font-variant-numeric:tabular-nums}.bar-label small{color:var(--vp-c-text-2)}
.bar-track{height:13px;background:var(--vp-c-bg-soft);border-radius:5px;position:relative}
.bar-fill{height:100%;background:var(--vp-c-brand-1);border-radius:5px;min-width:2px}
.bar-fill.over{background:#a97a4a}
.budget-marker{position:absolute;top:-4px;bottom:-4px;border-left:1px dashed var(--vp-c-text-2)}
.chart-note,.research-disclaimer{font-size:.72rem;color:var(--vp-c-text-2);line-height:1.75;margin:12px 0 0}
.progress-panel{margin-top:18px;padding:16px;border:1px solid var(--vp-c-divider);border-radius:10px}
.progress-panel h4{margin:0 0 9px;font-size:.96rem}.progress-overview{display:flex;gap:10px;justify-content:space-between;flex-wrap:wrap;font-size:.78rem}
.progress-overview span{color:var(--vp-c-text-2)}
.progress-panel table{width:100%;font-size:.78rem;margin:13px 0 0;display:table}
.progress-panel th,.progress-panel td{padding:9px;border-bottom:1px solid var(--vp-c-divider);text-align:left}
.links{display:flex;gap:12px;flex-wrap:wrap;margin-top:18px}.links a{font-size:.78rem}
button:focus-visible,a:focus-visible{outline:2px solid var(--vp-c-brand-1);outline-offset:2px}
@media(max-width:530px){.research-lab{padding:13px}.research-tabs button{padding:8px 4px;font-size:.73rem}.metric-panel,.progress-panel{padding:12px}.bar-label{font-size:.73rem}}
</style>