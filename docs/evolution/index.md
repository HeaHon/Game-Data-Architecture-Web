# Architecture Evolution

<div class="kicker">PROBLEM → DECISION → IMPLEMENTATION → LIMITATION</div>

초기 데이터 관리에서 시작해 생명주기 관리, 컨테이너 책임 분리, 참조 안정성을 순차적으로 다뤘습니다. 서로 다른 시점의 Git 원본을 혼동하지 않고 단계별로 표시합니다.

<EvolutionTimeline />

## 두 시점의 설계 비교

서로 다른 Git 구현 시점의 소유권, 접근 방식, 생명주기, 남은 한계를 나란히 비교할 수 있습니다.

<ArchitectureCompare />

## 단계별 구조적 변화

```mermaid
flowchart LR
  A["2026.09<br/>GameDatabaseManager<br/>+ 초기 DataScope"] --> B["2026.10<br/>계층형 DataScope<br/>리소스 직접 보유"]
  B --> C["2026.12<br/>등록형 Container<br/>소유권과 해제 계약"]
  C --> D["2026.12<br/>Holder / Handle<br/>상태 교체와 무효화"]
```

### 이 변천사를 해석할 때

- 2026년 9월에 확인되는 가장 이른 On-The-Rock 코드에도 이미 `DataScope`가 존재합니다. 이전 팀 게임의 `Static / Runtime / Flags` 구조와 혼동하지 않습니다.
- DataScope 단계와 등록형 Container 단계의 코드가 서로 다른 실제 Git 시점의 스냅샷입니다.
- CardFactory와 CombatPipeline은 이 수명 관리 구조의 단순한 다음 버전이 아니라 **게임 시스템에서 활용한 독립 구현 사례**입니다.

[원본 코드 파일 목록](https://github.com/HeaHon/Game-Data-Architecture/tree/main/source-excerpts)
