import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import EvolutionTimeline from '../components/EvolutionTimeline.vue'
import CardVariableDemo from '../components/CardVariableDemo.vue'
import ResearchBars from '../components/ResearchBars.vue'
import ArchitectureCompare from '../components/ArchitectureCompare.vue'
import SourceExplorer from '../components/SourceExplorer.vue'
import CardCombatFlow from '../components/CardCombatFlow.vue'
import DiagramViewer from '../components/DiagramViewer.vue'
import ResearchDashboard from '../components/ResearchDashboard.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('EvolutionTimeline', EvolutionTimeline)
    app.component('CardVariableDemo', CardVariableDemo)
    app.component('ResearchBars', ResearchBars)
    app.component('ArchitectureCompare', ArchitectureCompare)
    app.component('SourceExplorer', SourceExplorer)
    app.component('CardCombatFlow', CardCombatFlow)
    app.component('DiagramViewer', DiagramViewer)
    app.component('ResearchDashboard', ResearchDashboard)
  }
} satisfies Theme
