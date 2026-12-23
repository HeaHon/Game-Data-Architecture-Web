# Modular Game Framework — 구현 전 설계

::: warning 설계 상태
DI · Data · Resource 세 프레임워크는 **현재 프로젝트에서 완성되거나 도입된 시스템이 아닙니다.** 향후 프로젝트에서 검증할 구조 제안입니다.
:::

```mermaid
flowchart TB
  Game[Game Application] --> Root[Composition Root]
  Root --> DI[DI Framework]
  Root --> Data[Data Framework]
  Root --> Resource[Resource Framework]
  DI --> DotNet[.NET API]
  Data --> DotNet
  Resource --> DotNet
```

| 프레임워크 | 핵심 책임 |
| --- | --- |
| DI | 객체 구성·주입, Owned / Borrowed / Tracked 생명주기 |
| Data | Context / Store / Holder / Handle을 통한 상태 소유·교체·접근 |
| Resource | Owner / Lease / Handle을 통한 획득·대여·반환 |

세 프레임워크는 직접 참조하지 않고 애플리케이션의 Composition Root에서 필요한 범위만 결합할 계획입니다. 무조건 통합하거나 모든 게임에 도입하는 것이 목표가 아닙니다.

[상세 설계 문서](https://github.com/HeaHon/Game-Data-Architecture/blob/main/docs/09-modular-framework.md)
