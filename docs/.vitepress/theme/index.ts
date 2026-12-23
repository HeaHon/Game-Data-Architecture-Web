import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import EvolutionTimeline from '../components/EvolutionTimeline.vue'
import CardVariableDemo from '../components/CardVariableDemo.vue'
import ResearchBars from '../components/ResearchBars.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('EvolutionTimeline', EvolutionTimeline)
    app.component('CardVariableDemo', CardVariableDemo)
    app.component('ResearchBars', ResearchBars)
  }
} satisfies Theme
