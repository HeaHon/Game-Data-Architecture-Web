# Combat Pipeline

카드와 상태이상이 생성하는 효과를 공통 실행 경로로 전달해 Modifier, 무효화, 효과 적용, 사후 통지를 처리합니다.

```mermaid
flowchart TD
  Card[Card / Status] --> Enqueue[CombatPipeline.Enqueue]
  Enqueue --> Q[CombatActionQueue]
  Q --> Source[Source Outgoing Modifiers]
  Source --> Target[Target Incoming Modifiers]
  Target --> Global[Global Modifiers]
  Global --> Cancel{Cancelled?}
  Cancel -->|Yes| Skip[Skip]
  Cancel -->|No| Apply[Effect.Apply]
  Apply --> Notify[After-Apply Notifications]
```

## 핵심 구분

- `CombatEffectContext`: 효과와 Source/Target/변숫값을 함께 전달하는 실행 문맥.
- `CombatPipeline`: 효과 큐·전역 Modifier 관리와 등록.
- `CombatProcessor`: Source/Target/Global modifier 순서, Cancel, Apply, Notify.
- `DataPipeline`: 값 조회·데이터 수정 과정을 다루는 별도 파이프라인.

## 검증 한계

원본 코드 구조를 분석했으며 전체 게임의 PlayMode 테스트나 모든 효과의 예외·취소 경로를 검증한 것은 아닙니다. 정적 큐의 여러 전투 세션 격리 여부도 후속 과제입니다.

**소스:** [CombatPipeline.cs](https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/06-combat/original/CombatPipeline.cs) · [CombatProcessor.cs](https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/06-combat/original/CombatProcessor.cs)
