# 02. DataScope 확장

**실제 소스 시점:** 2026년 10월 · `d2b18796fa86`

## 변화

Scope가 부모/자식 구조와 상태 소유를 다루면서 `AddressableContainer`, `ObjectPoolContainer`, `NativeMemoryContainer`를 직접 보유합니다. 종료 전파와 자원 정리가 중요한 책임이 되었습니다.

<div class="architecture-diagram" role="group" aria-label="계층형 DataScope · 자원 관리"><img src="/Game-Data-Architecture-Web/diagrams/scope.svg" alt="부모와 자식 Scope, 상태와 Addressable·Pool·NativeMemory 컨테이너 소유 관계" loading="lazy" /></div>

## 구조적 한계

서로 다른 자원 시스템이 Scope 구현에 직접 결합되어 확장 시 Scope 수정이 필요해집니다. 이 시점의 구현은 `ConcurrentDictionary`와 CAS 상태를 사용했으며 **후속 메인 스레드 전용 등록형 Scope와 동일하지 않습니다.**

**원본:** [DataScope.cs](https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/02-data-scope/original/DataScope.cs)
