# 01. 초기 GameDatabaseManager

**실제 소스 시점:** 2026년 9월 · `35300b906fda`

## 구조

`GameDatabaseManager`가 `StaticRoot` · `Persistent` · 활성 Scope 인덱스를 관리합니다. 초기 `DataScope`는 상태 저장용 문자열 키 딕셔너리와 Addressable Container를 보유합니다.

<div class="architecture-diagram" role="group" aria-label="초기 GameDatabaseManager · Scope"><img src="/Game-Data-Architecture-Web/diagrams/initial.svg" alt="초기 관리자, StaticRoot, Persistent, Scope Index, DataScope와 로컬 상태·Addressable 자원 사이 관계" loading="lazy" /></div>

## 얻은 것

전역 접근 경로를 단순화하면서 데이터 수명 범위를 분리하기 시작했습니다.

## 남은 문제

외부에 가변 상태 객체가 직접 전달될 수 있고, 상태 식별은 문자열 기반입니다. 자원 기능도 Scope 구현에 연결되어 있습니다.

**이 단계는 SchoolEscape의 초기 GameDatabaseManager 원문과 동일하지 않습니다.** On-The-Rock의 가장 이른 확인 가능한 구현을 사용합니다.

**원본:** [GameDatabaseManager.cs](https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/01-initial-manager/original/GameDatabaseManager.cs) · [DataScope.cs](https://github.com/HeaHon/Game-Data-Architecture/blob/main/source-excerpts/01-initial-manager/original/DataScope.cs)
