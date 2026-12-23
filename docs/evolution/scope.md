# 02. DataScope 확장

**실제 소스 시점:** 2026년 10월 · `d2b18796fa86`

## 변화

Scope가 부모/자식 구조와 상태 소유를 다루면서 `AddressableContainer`, `ObjectPoolContainer`, `NativeMemoryContainer`를 직접 보유합니다. 종료 전파와 자원 정리가 중요한 책임이 되었습니다.

```mermaid
flowchart TD
  Parent[Parent Scope] --> Child[Child Scope]
  Child --> State[Local States]
  Child --> Addressables[Addressable Container]
  Child --> Pool[Object Pool Container]
  Child --> Native[Native Memory Container]
```

## 구조적 한계

서로 다른 자원 시스템이 Scope 구현에 직접 결합되어 확장 시 Scope 수정이 필요해집니다. 이 시점의 구현은 `ConcurrentDictionary`와 CAS 상태를 사용했으며 **후속 메인 스레드 전용 등록형 Scope와 동일하지 않습니다.**

**원본:** [DataScope.cs](https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/02-data-scope/original/DataScope.cs)
