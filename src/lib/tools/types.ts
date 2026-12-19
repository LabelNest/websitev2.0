// Free tools hub: one engine, each tool is a config. Adding a tool means adding a config object, not code.

export type AudienceId = 'incubators' | 'funds' | 'state-bodies' | 'founders'
export type ProductId = 'orbit' | 'command' | 'ascent'
export type Tone = 'low' | 'mid' | 'high'
/** Every question has three answers: Yes (2), Partly (1), No (0). */
export type AnswerValue = 0 | 1 | 2

export interface ToolArea {
  name: string
  /** One line shown on the question screen under the area name. */
  why: string
  /** Short fix paragraph shown when this area is one of the three biggest gaps. Ends with the product step. */
  fix: string
  questions: string[]
}

export interface ToolBand {
  /** Inclusive upper bound of the total score for this band. The last band's bound equals the tool's maximum. */
  upTo: number
  label: string
  line: string
  tone: Tone
}

export interface ToolFaq { q: string; a: string }

export interface ToolConfig {
  id: string
  audience: AudienceId
  title: string
  hook: string
  measures: string
  metaTitle: string
  metaDescription: string
  /** Which product the result page sends people to. */
  product: ProductId
  /** The next step on the result page for this tool. */
  cta: { primary: string; secondary: string }
  areas: ToolArea[]
  bands: ToolBand[]
  faq: ToolFaq[]
  /** True when the questions are LabelNest's own and not taken from any official framework. Shown on the page. */
  ownQuestions?: boolean
  /** Shows the "not an official AIM or NITI Aayog assessment" notice and the Orbit v2.0 waitlist. */
  assessmentNotice?: boolean
}

export interface AreaScore { name: string; score: number; max: number; pct: number }
export interface ScoreResult {
  total: number
  max: number
  areas: AreaScore[]
  band: ToolBand
  /** The three areas with the lowest percentage, ties broken by the order the areas appear. */
  gaps: Array<AreaScore & { fix: string; index: number }>
}

export interface Utm { source?: string; medium?: string; campaign?: string; term?: string; content?: string }
