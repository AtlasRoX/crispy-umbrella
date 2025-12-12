export interface TimestampData {
  label: string
  start: number
  end: number
  description: string
}

export interface VideoData {
  youtubeId: string
  timestamps: TimestampData[]
}

export interface ScheduleItem {
  start: string
  end: string
  title: string
  description?: string
}

export interface CodeSample {
  language: string
  code: string
}

export interface MainProject {
  title: string
  description: string
  steps: string[]
  codeSamples?: CodeSample[]
}

export interface MicroProject {
  title: string
  goal?: string
  durationMin: number
  steps: string[]
}

export interface BuildGuideSummary {
  folderStructure?: string
  keySteps: string[]
  keyConceptsUsed?: string[]
}

export interface DebuggingIssue {
  symptom: string
  fix: string
}

export interface TestingItem {
  description: string
  checked?: boolean
}

export interface DocumentationStudy {
  resources: string[]
  focusPoints: string[]
}

export interface Practice {
  exercises: string[]
  debugging: string[]
}

export interface EndOfDaySummary {
  achievements?: string
  struggles?: string
  tomorrowPlan?: string
  completedTasks?: string[]
  challengesFaced?: string
  lessonsLearned?: string
  tomorrowGoals?: string[]
  todayBuilt?: string
  todayLearned?: string
  syntaxMemorized?: string
}

export interface SelfTestQuestion {
  question: string
  answer: string
}

export interface JavaScriptConcept {
  name: string
  explanation: string
}

export interface RevisionDrill {
  tasks: string[]
}

export interface PerformanceTracking {
  learningEfficiency?: number // 1-10
  focusScore?: number // 1-10
  skillsMastered: string[]
  skillsNeedingReview: string[]
}

export interface RefactoringTask {
  description: string
  before?: string
  after?: string
}

export interface DayData {
  dayNumber: number
  title: string
  completed: boolean
  badge: string
  video: VideoData
  schedule: ScheduleItem[]
  topics: string[]
  milestones: string[]
  mainProject: MainProject
  microProject: MicroProject
  documentationStudy: DocumentationStudy
  practice: Practice
  motivation: string
  notes: string
  endOfDaySummaryTemplate: EndOfDaySummary
  selfTestQuestions?: SelfTestQuestion[]
  javascriptConcept?: JavaScriptConcept
  revisionDrill?: RevisionDrill
  performanceTracking?: PerformanceTracking
  refactoringTasks?: RefactoringTask[]
  buildGuideSummary?: BuildGuideSummary
  debuggingGuide?: DebuggingIssue[]
  testingChecklist?: TestingItem[]
  disciplineRules?: string[]
}

// Additional updates can be inserted here if needed
