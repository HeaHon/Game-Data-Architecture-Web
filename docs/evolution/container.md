# 03. 등록형 Container

**실제 소스 시점:** 2026년 12월 · `edb225cc6233`

## 설계 의도

Scope는 컨테이너의 구체 동작 대신 등록과 소유권 이전, 부모 탐색, 역순 정리 계약을 담당합니다.

<div class="architecture-diagram" role="group" aria-label="등록형 Container · 소유권 분리"><img src="/Game-Data-Architecture-Web/diagrams/container.svg" alt="DataScope가 타입별 IScopeContainer를 등록하고 역순으로 정리하는 구조" loading="lazy" /></div>

## 확인해야 할 불변식

- 같은 타입 중복 등록을 피합니다.
- 같은 인스턴스를 다른 Scope가 중복 소유하지 않도록 합니다.
- 종료 시 자식과 등록 컨테이너를 정리합니다.
- 메인 스레드 계약과 정적 소유권 레지스트리의 비용은 개선 여지로 남습니다.

**원본:** [DataScope.cs](https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/03-registered-container/original/DataScope.cs) · [IScopeContainer.cs](https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/03-registered-container/original/IScopeContainer.cs)
