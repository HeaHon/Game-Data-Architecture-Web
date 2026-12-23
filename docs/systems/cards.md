# Data-Driven Card System

카드 정의(JSON)를 런타임 상태와 실행 로직에서 분리한 실제 게임 시스템을 분석합니다. 여기서 표시하는 JSON은 **신규 중립 예제**이고 실제 게임 콘텐츠가 아닙니다.

## 처리 흐름

```mermaid
flowchart TB
  Template["JSON Template"] --> Factory[CardFactory]
  Factory --> Instance["CardInstance / Grade / ResolvedVariables"]
  Instance --> Trigger[ON_PLAY Trigger]
  Trigger --> Processor[CardEffectProcessor]
  Processor --> Registry[Action Handler Registry]
  Registry --> Action[DEAL_DAMAGE]
  Action --> Combat[CombatPipeline]
```

## 등급별 변수 해결 예시

<CardVariableDemo />

실제 프로젝트에서는 `CardFactory`의 코드 안에 템플릿에서 변수를 해석하는 부분이 포함되어 있습니다. **따로 존재하지 않는 `VariableResolver.cs`를 만든 것으로 표시하지 않습니다.**

## 카드에서 전투 효과까지 인터랙티브 추적

아래 뷰어에서 등급과 처리 단계를 바꾸어 JSON 정의에서 변수 해결, 액션 핸들러, 전투 Modifier 및 Apply까지 이어지는 경로를 탐색할 수 있습니다. 표시되는 값은 **공개 중립 예시를 이용한 설명용 추적**으로, Unity 전투 런타임을 실행한 결과가 아닙니다.

<CardCombatFlow />

## 실제 구현과 예제의 경계

| 구성 | 실제 구현 | 웹사이트 설명 |
| --- | --- | --- |
| CardFactory | 구현 완료 | JSON 기반 생성과 등급 처리 |
| CardInstance | 구현 완료 | 인스턴스별 변수/상태 |
| CardEffectProcessor | 구현 완료 | 트리거와 Action 실행 |
| Handler Registry | 구현 완료 | Handler 등록·조회 |
| 카드 JSON 예시 | 설명용 | 등급 1/2/3 고정값과 DEAL_DAMAGE |

독립 데모는 실제 게임의 `CardFactory` 또는 모든 액션 타입을 실행하는 통합 시뮬레이터가 아닙니다.

**소스:** [CardFactory.cs](https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/05-data-driven/original/CardFactory.cs) · [CardEffectProcessor.cs](https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/05-data-driven/original/CardEffectProcessor.cs) · [연구용 설명](https://github.com/HeaHon/Game-Data-Architecture/blob/main/docs/05-data-driven-cards.md)
