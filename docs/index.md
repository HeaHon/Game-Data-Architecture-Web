---
layout: home
hero:
  name: "Game Data Architecture"
  text: "게임 데이터의 소유권과 생명주기를 설계하다"
  tagline: "실제 C# 구현의 설계 변화, 데이터 주도 전투 시스템, SQLite 실험 결과를 원본 코드와 함께 검증할 수 있는 기술 포트폴리오."
  actions:
    - theme: brand
      text: 아키텍처 변천사
      link: /evolution/
    - theme: alt
      text: 코드 탐색
      link: /source/
    - theme: alt
      text: SQLite 연구
      link: /research/
features:
  - icon: '🔀'
    title: Architecture Evolution
    details: 게임 프로젝트에서 관찰한 문제에 따라 Scope, Container, Holder/Handle이 어떻게 바뀌었는지 추적합니다.
    link: /evolution/
  - icon: '🃏'
    title: Data-Driven Systems
    details: 카드 JSON 정의부터 변수 해결과 Action Handler, CombatPipeline까지 실제 설계를 분석합니다.
    link: /systems/cards
  - icon: '🗃️'
    title: Database Research
    details: SQLite를 런타임 상태의 단일 원본으로 사용하는 연구 A/B/C의 실측과 한계를 구분합니다.
    link: /research/
  - icon: '🧩'
    title: Future Architecture
    details: DI / Data / Resource 프레임워크를 독립적으로 구성하기 위한 미구현 설계안을 설명합니다.
    link: /future
---

<div class="kicker">EVIDENCE FIRST · ORIGINAL SOURCE · CONTROLLED EXPERIMENTS</div>


<div class="portfolio-stats" aria-label="기술 포트폴리오 핵심 자료 규모">
  <a class="stat-tile" href="/Game-Data-Architecture-Web/evolution/"><strong>04</strong><span>아키텍처 발전 단계</span><small>실제 Git 스냅샷 기반</small></a>
  <a class="stat-tile" href="/Game-Data-Architecture-Web/source/"><strong>26</strong><span>공개된 원본 C# 파일</span><small>6개 시스템별 출처 연결</small></a>
  <a class="stat-tile" href="/Game-Data-Architecture-Web/research/"><strong>210</strong><span>연구 통과 조합</span><small>전체 계획 299개 중</small></a>
</div>

## 이 사이트에서 확인할 수 있는 것

이 포트폴리오는 **데이터를 어디에 저장할지**보다 **누가 소유하고, 언제 해제하며, 외부에 어떤 방법으로 제공할지**를 탐구합니다. 기존 팀 게임의 실제 구현, 별도 작성한 공개 예제, DB 연구 실측, 미래 설계안을 명확히 구분합니다.

<EvolutionTimeline />

## 처음 방문한다면

1. [아키텍처 발전 과정](/evolution/)에서 소유권과 생명주기 문제를 확인합니다.
2. [원본 C# 소스 탐색](/source/)으로 실제 구현 근거를 살펴봅니다.
3. [카드·전투 실행 흐름](/systems/cards)에서 데이터를 행동으로 변환하는 구조를 탐색합니다.
4. [SQLite 연구 대시보드](/research/)에서 측정 조건과 한계를 함께 확인합니다.

이 사이트는 구현한 기능, 독립 설명 예제, 실험 결과, 향후 미구현 설계를 **서로 구분하여 제시합니다.**

## 자료의 역할

| 구분 | 여기서 제공하는 것 | 정식 자료 |
| --- | --- | --- |
| Architecture | 설계 변화와 구현의 연결 | [원본 C# 발췌](https://github.com/HeaHon/Game-Data-Architecture/tree/main/source-excerpts) |
| Data-Driven | 카드·전투 처리 흐름 / 중립 데모 | [기술 문서](https://github.com/HeaHon/Game-Data-Architecture/tree/main/docs) |
| Database | 벤치마크를 읽는 방법과 한계 | [SQLiteMemoryEngine](https://github.com/HeaHon/SQLiteMemoryEngine) |
| Future | DI · Data · Resource 분리 제안 | [미구현 아키텍처 설계](https://github.com/HeaHon/Game-Data-Architecture/blob/main/docs/09-modular-framework.md) |

## 관련 GitHub 저장소

- [Game-Data-Architecture — 실제 C# 원본 및 기술 문서](https://github.com/HeaHon/Game-Data-Architecture)
- [SQLiteMemoryEngine — DB 연구 구현과 측정 자료](https://github.com/HeaHon/SQLiteMemoryEngine)
- [Game-Data-Architecture-Web — 이 사이트의 공개 소스코드](https://github.com/HeaHon/Game-Data-Architecture-Web)

::: tip 범위
웹사이트는 정적 기술 설명과 시각화를 제공하며 실제 Unity 프로젝트의 실행 버전이나 연구 결과를 실시간 조회하는 서버가 아닙니다. PDF 제출본과는 독립적으로 관리합니다.
:::
