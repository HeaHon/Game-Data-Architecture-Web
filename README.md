# Game Data Architecture — Web

> **공개 기술 포트폴리오:** https://heahon.github.io/Game-Data-Architecture-Web/

[웹사이트 바로가기](https://heahon.github.io/Game-Data-Architecture-Web/) · [설계 발전](https://heahon.github.io/Game-Data-Architecture-Web/evolution/) · [원본 C# 탐색](https://heahon.github.io/Game-Data-Architecture-Web/source/) · [SQLite 연구](https://heahon.github.io/Game-Data-Architecture-Web/research/)

On-The-Rock의 데이터 관리 설계 발전과 실제 C# 구현, Data-Driven 카드·전투 시스템, SQLiteMemoryEngine 연구, 후속 프레임워크 설계를 묶은 **정적 기술 포트폴리오 사이트**입니다.

원본 코드/연구 결과 저장소와 웹페이지를 분리합니다.

- [원본 코드와 기술 문서](https://github.com/HeaHon/Game-Data-Architecture)
- [SQLiteMemoryEngine](https://github.com/HeaHon/SQLiteMemoryEngine)
- [공개 GitHub Pages 웹사이트](https://heahon.github.io/Game-Data-Architecture-Web/)

## 프로젝트 구성

- `docs/index.md`: 포트폴리오 홈페이지
- `docs/evolution/`: 실제 Git 스냅샷을 근거로 한 발전 과정
- `docs/systems/`: 카드 JSON 변수 해결 데모 및 CombatPipeline 분석
- `docs/research/`: 실측 결과·조건·한계
- `docs/future.md`: 구현 전 DI/Data/Resource 설계
- `docs/source/`: 원본 C# 파일 탐색 및 공개 범위
- `docs/.vitepress/components/`: 타임라인, JSON 변수 데모, 연구 차트
- `.github/workflows/deploy.yml`: GitHub Pages 배포

## 시작하기

Node.js 22 권장. 저장소 루트에서:

```bash
npm install
npm run dev
```

브라우저에서 터미널에 표시된 로컬 주소로 접속합니다. 프로덕션 빌드:

```bash
npm run build
npm run preview
```

최초 `npm install` 후 생성되는 `package-lock.json`을 **함께 커밋하는 것을 권장합니다.** 현재 배포 워크플로는 스타터 ZIP에 lockfile이 없다는 점을 고려해 `npm install`을 사용합니다. lockfile을 커밋한 뒤 `npm ci`로 전환하면 재현성을 높일 수 있습니다.

## GitHub Pages 배포

1. GitHub에서 공개 저장소 `HeaHon/Game-Data-Architecture-Web` 생성 (README 없이).
2. 이 프로젝트 파일을 업로드/푸시. `package-lock.json` 생성 후 함께 커밋.
3. GitHub **Settings → Pages → Build and deployment → Source → GitHub Actions**.
4. `main`의 Actions workflow가 성공하면 Pages 배포 URL을 확인합니다.

현재 설정의 `base`는 `/Game-Data-Architecture-Web/`이며, 저장소 이름이 바뀌면 `docs/.vitepress/config.mts`와 사이트 URL을 같이 수정해야 합니다.

## 구분 및 검증

이 저장소는 공개 웹사이트 *소스 프로젝트*입니다. 팀 게임 원본 C#·게임 에셋·원본 카드 JSON은 이 저장소에 복제하지 않습니다. 실제 코드와 실측은 출처 저장소 링크로 연결합니다. 웹사이트의 인터랙티브 예제는 설명용이지 실제 게임 실행 환경이 아닙니다.

**상태:** GitHub Pages 공개 배포 중이며, Pull Request마다 링크·SVG·빌드를 검증합니다. 배포 상태는 [GitHub Actions](https://github.com/HeaHon/Game-Data-Architecture-Web/actions)를 참조하세요.

## 다이어그램 렌더링

VitePress는 현재 설정만으로 `mermaid` 코드 펜스를 시각화하지 않기 때문에, 구조도 8개를 정적 SVG로 제공하고 원본 Mermaid 정의를 `docs/diagrams/*.mmd`에 보존합니다. 사이트 이미지 파일은 `docs/public/diagrams/*.svg`이며 모바일에서는 가로 스크롤로 확인할 수 있습니다. 외부 Mermaid CDN이나 별도 런타임 패키지 없이 배포됩니다.

## 다이어그램 조작

각 시스템에서 **전체 구조도**를 선택한 뒤 마우스 왼쪽 버튼을 누른 채 이동할 수 있습니다. 확대/축소는 50~250%이며 '초기화'를 누르면 100%와 좌상단 위치로 복귀합니다. 모바일에서는 터치 스크롤, 키보드에서는 포커스를 준 뒤 방향키 스크롤을 사용할 수 있습니다. 8개 SVG는 대비를 개선한 슬레이트/틸 색상으로 통일했습니다.

## 품질 점검

```bash
npm ci
npm run check:site
npm run build
```

검수 범위와 남은 수동 확인 항목: [QUALITY_AUDIT.md](QUALITY_AUDIT.md).
