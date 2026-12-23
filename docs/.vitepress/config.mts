import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'ko-KR',
  title: 'Game Data Architecture',
  description: '게임 데이터 아키텍처의 발전과 연구 — 실제 구현, 근거, 한계',
  base: '/Game-Data-Architecture-Web/',
  cleanUrls: false,
  sitemap: { hostname: 'https://heahon.github.io/Game-Data-Architecture-Web/' },
  lastUpdated: false,
  head: [
    ['meta', { name: 'theme-color', content: '#14171d' }],
    ['meta', { name: 'robots', content: 'index,follow' }]
  ],
  themeConfig: {
    siteTitle: 'Game Data Architecture',
    nav: [
      { text: 'Overview', link: '/' },
      { text: 'Evolution', link: '/evolution/' },
      { text: 'Systems', link: '/systems/cards' },
      { text: 'Research', link: '/research/' },
      { text: 'Source', link: '/source/' },
      { text: 'GitHub', link: 'https://github.com/HeaHon/Game-Data-Architecture' }
    ],
    sidebar: [
      { text: 'Introduction', items: [
        { text: 'Overview', link: '/' },
        { text: '연구 관점', link: '/about' }
      ] },
      { text: 'Architecture Evolution', collapsed: false, items: [
        { text: '변천사와 비교', link: '/evolution/' },
        { text: '01 초기 관리자', link: '/evolution/initial' },
        { text: '02 DataScope', link: '/evolution/scope' },
        { text: '03 Container', link: '/evolution/container' },
        { text: '04 Holder / Handle', link: '/evolution/holder' }
      ] },
      { text: 'Game Systems', items: [
        { text: '데이터 주도 카드', link: '/systems/cards' },
        { text: '전투 파이프라인', link: '/systems/combat' }
      ] },
      { text: 'Research & Design', items: [
        { text: 'SQLiteMemoryEngine', link: '/research/' },
        { text: '실험 조건과 한계', link: '/research/method' },
        { text: 'Modular Framework', link: '/future' }
      ] },
      { text: 'Reference', items: [
        { text: '원본 코드 탐색', link: '/source/' },
        { text: '공개 범위', link: '/source/policy' }
      ] }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/HeaHon/Game-Data-Architecture-Web' }
    ],
    search: { provider: 'local' },
    footer: {
      message: 'Development evidence, independent examples, and research findings are kept distinct.',
      copyright: 'Game Data Architecture — technical portfolio'
    },
    outline: { level: [2, 3], label: '이 페이지' },
    docFooter: { prev: '이전', next: '다음' },
    returnToTopLabel: '맨 위로',
    sidebarMenuLabel: '목차',
    darkModeSwitchLabel: '테마',
    lightModeSwitchTitle: '라이트 테마',
    darkModeSwitchTitle: '다크 테마',
    lastUpdatedText: '최종 갱신'
  }
})
