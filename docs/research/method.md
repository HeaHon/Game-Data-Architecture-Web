# 측정 방법과 해석의 한계

| 기준 | 값 |
| --- | --- |
| Run ID | `20261222T153040Z-da4fb8` |
| 런타임 | Unity 6000.3.14f1 / Windows x64 Standalone / Mono |
| CPU | Intel i9-13900H |
| 데이터 | V2 C3_High / FixedV1 / S100/S1K |
| Seed | Data 42 / Workload 100 |
| 실행 프로필 | Quick · VerifyAndMeasure |
| 측정·워밍업 | 5,440 / 366 |

[대화형 연구 결과 대시보드](/research/)에서는 A/B/C 각각의 측정 항목을 개별로 선택할 수 있습니다. 수치는 아래 실행 ID를 기준으로 정적 표시되며, 새 실험을 실행하지 않습니다.

## 작업 조합 진행률

총 299조합 중 **Pass 210 · Timeout 1 · NotStarted 88 · Fail 0**.

| 연구 | S100 | S1K |
| --- | --- | --- |
| A Master | 30/30 | 27/27 |
| B Runtime | 84/84 | 32/84 |
| C Recovery | 37/37 | 0/37 |

## 성능 해석 제한

- S1K Runtime B의 DB 관련 실험 상당수와 C 실험 전체는 완료되지 않았습니다.
- P95 표본 크기가 3~8인 그룹이 존재하므로 장기 Tail 지연 수치로 일반화하면 안 됩니다.
- 비교하는 경로마다 물리적인 저장 Shape나 명령 구현이 달라 순수 DB 엔진 비교가 아닐 수 있습니다.
- 단일 PC, Unity Standalone, 지정된 데이터셋/명령 추적에 대한 측정입니다.
- 전체 게임 프레임·GC·장시간 실행·멀티 플랫폼에 대한 보증은 아닙니다.

[연구 원본](https://github.com/HeaHon/SQLiteMemoryEngine) · [상세 방법 문서](https://github.com/HeaHon/Game-Data-Architecture/blob/main/docs/08-experiment-method.md)
