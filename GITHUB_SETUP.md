# GitHub 저장소 최초 업로드 가이드

## GitHub 저장소 만들기

- https://github.com/new
- Owner: `HeaHon`
- Repository name: `Game-Data-Architecture-Web`
- Visibility: **Public**
- **Add README, .gitignore, License** 옵션은 사용하지 않고 빈 저장소로 생성 (이 프로젝트에 이미 파일이 있음)

## Windows PowerShell에서 업로드하기

ZIP을 압축 해제한 폴더에서:

```powershell
npm install
npm run build
git init
git branch -M main
git add .
git commit -m "feat(web): initialize technical portfolio site"
git remote add origin https://github.com/HeaHon/Game-Data-Architecture-Web.git
git push -u origin main
```

`npm install`이 `package-lock.json`을 만듭니다. 해당 파일도 포함해 최초 커밋하세요. 이미 Git을 초기화한 저장소에 복사했다면 `git init`은 건너뛰세요.

## GitHub Pages

- Settings → Pages → Source → **GitHub Actions**
- Actions 탭에서 `Deploy VitePress to GitHub Pages` 성공 확인
- 배포 주소: `https://heahon.github.io/Game-Data-Architecture-Web/`

소스 저장소를 별도로 유지하기 때문에 이 저장소에는 팀 게임의 원본 C# 코드를 복제할 필요가 없습니다.
