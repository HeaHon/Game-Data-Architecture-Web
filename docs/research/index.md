# SQLiteMemoryEngine 연구

## 목표

DB가 기본 C# 컬렉션보다 빠르다고 증명하는 연구가 아니라, **SQLite를 게임 런타임 상태의 단일 원본으로 사용할 수 있는지** 검증하는 실험입니다.

- **B Runtime:** 게임 틱에서 직접 DB를 읽고 갱신하는 비용
- **C Save / Recovery:** 트랜잭션·스냅숏·변경 이력 복원
- **A Master:** 마스터 데이터 적재·조건 검색·관계 조회

## 연구별 성능 비교와 실험 진행률

B 런타임, C 저장·복구, A 마스터 데이터를 선택해 각기 다른 작업 단위의 실측 P95와 실험 진행 범위를 확인할 수 있습니다. 다른 워크로드를 하나의 성능 순위로 합산하지 않습니다.

<ResearchDashboard />

## 대표 Mixed-path 결과 상세 표

| 경로 | P95 (ms) | 60Hz 16.67ms 기준 |
| --- | ---: | ---: |
| Optimized Collection | 0.0186 | 0.11% |
| Collection | 0.0258 | 0.15% |
| SQLite Native | **0.4370** | **2.62%** |
| LiteDB | 16.4447 | 98.65% |

실험: **2026-12-22 Quick Run / S100 · C3 · FixedV1 / 활성 엔티티 64개 / 틱당 20명령 / n=8**. SQLite 8/8 측정 틱이 해당 데이터 처리 예산 내에 있었지만, 이것이 전체 게임의 60FPS를 보증하지는 않습니다.

## 복구 결과와 반례

이 제한된 시나리오에서 SQLite Snapshot의 Undo P95는 0.9018ms, Redo P95는 0.6209ms였습니다. 반면 전체 Save/Load는 짧지 않았고, 넓은 범위를 다루는 Cold C02 조회는 SQLite 17.2717ms (n=3)로 단일 60Hz 예산을 초과했습니다.

**결론:** 데이터 중심 워크로드에서의 가능성을 확인했지만, DB를 모든 게임의 기본 상태 저장소로 추천할 충분한 근거는 아닙니다.

[실험 조건과 미완료 항목](/research/method) · [실제 연구 구현 저장소](https://github.com/HeaHon/SQLiteMemoryEngine) · [기술 보고서](https://github.com/HeaHon/Game-Data-Architecture/blob/main/docs/07-database-research.md)
