# 04. Holder / Handle

**실제 소스 시점:** 2026년 12월 · `edb225cc6233`

## 문제

상태 객체를 교체한 후 이를 보관하던 소비자가 오래된 참조를 계속 사용할 수 있습니다. 상태 원본을 외부에 직접 전달하면 소유자가 교체하더라도 자동 동기화되지 않습니다.

## 설계

<div class="architecture-diagram" role="group" aria-label="Holder / Handle · 상태 간접 참조"><img src="/Game-Data-Architecture-Web/diagrams/holder.svg" alt="Consumer → Handle → Holder → 현재 상태 간접 참조" loading="lazy" /></div>

| 연산 | Holder 처리 | 기존 Handle |
| --- | --- | --- |
| Replace | 유지하고 새 상태 연결 | 새 상태 읽기 |
| Remove | 무효화 | 사용 불가 |
| Re-register | 새 Holder 생성 | 이전 Handle은 복구되지 않음 |
| Store Dispose | 보유 Holder 전체 무효화 | 사용 불가 |

## 한계

Handle을 사용했다고 해서 기존 모든 가변 참조 API가 완전히 사라진 것은 아닙니다. 외부 참조를 감추는 API 계약은 이후 범용 Data Framework의 검증 대상입니다.

**원본:** [StateHolder.cs](https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/04-holder-handle/original/StateHolder.cs) · [LocalCardHandle.cs](https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/04-holder-handle/original/LocalCardHandle.cs)
