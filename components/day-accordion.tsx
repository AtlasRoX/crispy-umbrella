"use client"

import type React from "react"

import { useState } from "react"
import { ChevronDown, CheckCircle2, Circle, Award, Calendar, Target, Code, BookOpen, Lightbulb, FolderTree, Bug, AlertCircle } from "lucide-react"
import { VideoPlayer } from "@/components/video-player"
import { NotesSection } from "@/components/notes-section"
import type { DayData } from "@/lib/types"

interface DayAccordionProps {
  day: DayData
  onUpdate: (day: DayData) => void
}

export function DayAccordion({ day, onUpdate }: DayAccordionProps) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleComplete = () => {
    onUpdate({ ...day, completed: !day.completed })
  }

  return (
    <div className="group bg-card rounded-2xl border border-border overflow-hidden shadow-premium hover:shadow-premium-hover transition-all duration-300">
      {/* Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-8 py-6 flex items-center justify-between hover:bg-gradient-to-r hover:from-primary/5 hover:to-accent-purple/5 transition-all duration-200"
      >
        <div className="flex items-center gap-5">
          <div
            onClick={(e) => {
              e.stopPropagation()
              toggleComplete()
            }}
            className="flex-shrink-0 transition-transform hover:scale-110 cursor-pointer"
          >
            {day.completed ? (
              <CheckCircle2 className="w-7 h-7 text-primary drop-shadow-sm" />
            ) : (
              <Circle className="w-7 h-7 text-muted-foreground hover:text-primary transition-colors" />
            )}
          </div>
          <div className="text-left">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">Day {day.dayNumber}</span>
              {day.badge && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-accent/20 to-amber-500/20 border border-accent/30 text-accent text-xs font-bold uppercase tracking-wide shadow-sm">
                  <Award className="w-3.5 h-3.5" />
                  {day.badge}
                </span>
              )}
            </div>
            <h3 className="text-xl font-bold text-foreground mt-2 group-hover:text-primary transition-colors">
              {day.title}
            </h3>
          </div>
        </div>
        <ChevronDown
          className={`w-6 h-6 text-muted-foreground transition-all duration-300 ${isOpen ? "rotate-180 text-primary" : "group-hover:text-primary"}`}
        />
      </button>

      {/* Content */}
      {isOpen && (
        <div className="px-8 pb-8 space-y-8 animate-in fade-in slide-in-from-top-2 duration-300">
          {/* Video Player */}
          <VideoPlayer video={day.video} />

          {/* Schedule */}
          <Section icon={<Calendar className="w-5 h-5" />} title="Daily Schedule" iconColor="text-primary">
            <div className="space-y-3">
              {day.schedule.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-primary/5 to-accent-purple/5 border border-primary/10 hover:border-primary/20 transition-colors"
                >
                  <span className="text-sm font-bold text-primary min-w-[110px] bg-primary/10 px-3 py-1.5 rounded-lg">
                    {item.start} - {item.end}
                  </span>
                  <span className="text-sm font-medium text-foreground">{item.title}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* Topics & Milestones */}
          <div className="grid sm:grid-cols-2 gap-6">
            <Section icon={<Target className="w-5 h-5" />} title="Topics Covered" iconColor="text-accent-teal">
              <ul className="space-y-2.5">
                {day.topics.map((topic, i) => (
                  <li key={i} className="text-sm text-foreground flex items-start gap-3 group/item">
                    <span className="text-accent-teal mt-1 text-lg group-hover/item:scale-125 transition-transform">
                      •
                    </span>
                    <span className="leading-relaxed">{topic}</span>
                  </li>
                ))}
              </ul>
            </Section>

            <Section icon={<Award className="w-5 h-5" />} title="Milestones" iconColor="text-accent">
              <ul className="space-y-2.5">
                {day.milestones.map((milestone, i) => (
                  <li key={i} className="text-sm text-foreground flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                    <span className="leading-relaxed">{milestone}</span>
                  </li>
                ))}
              </ul>
            </Section>
          </div>

          {/* Main Project */}
          <Section icon={<Code className="w-5 h-5" />} title="Main Project" iconColor="text-accent-purple">
            <div className="space-y-5">
              <div className="p-5 rounded-xl bg-gradient-to-br from-accent-purple/10 to-primary/10 border border-accent-purple/20">
                <h4 className="font-bold text-lg text-foreground mb-2">{day.mainProject.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{day.mainProject.description}</p>
              </div>
              <div>
                <h5 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wide">Steps:</h5>
                <ol className="space-y-3">
                  {day.mainProject.steps.map((step, i) => (
                    <li
                      key={i}
                      className="text-sm text-foreground flex gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <span className="text-primary font-bold min-w-[28px] h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              {day.mainProject.codeSamples && day.mainProject.codeSamples.length > 0 && (
                <div>
                  <h5 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wide">Code Samples:</h5>
                  {day.mainProject.codeSamples.map((sample, i) => (
                    <pre
                      key={i}
                      className="bg-muted/50 border border-border p-5 rounded-xl overflow-x-auto text-xs font-mono shadow-inner"
                    >
                      <code>{sample.code}</code>
                    </pre>
                  ))}
                </div>
              )}
            </div>
          </Section>

          {/* Micro Project */}
          <Section icon={<Lightbulb className="w-5 h-5" />} title="Micro Project" iconColor="text-accent">
            <div className="space-y-3 p-5 rounded-xl bg-gradient-to-br from-accent/10 to-amber-500/10 border border-accent/20">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-foreground">{day.microProject.title}</h4>
                <span className="text-xs font-bold text-accent bg-accent/20 px-3 py-1 rounded-full">
                  {day.microProject.durationMin} mins
                </span>
              </div>
              <ul className="space-y-2">
                {day.microProject.steps.map((step, i) => (
                  <li key={i} className="text-sm text-foreground flex gap-3">
                    <span className="text-accent font-bold">→</span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Section>

          {/* Documentation Study */}
          <Section icon={<BookOpen className="w-5 h-5" />} title="Documentation Study" iconColor="text-accent-teal">
            <div className="space-y-4">
              <div>
                <h5 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wide">Resources:</h5>
                <ul className="space-y-2">
                  {day.documentationStudy.resources.map((resource, i) => (
                    <li key={i}>
                      <a
                        href={resource}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:text-accent-purple font-medium underline decoration-primary/30 hover:decoration-accent-purple transition-colors"
                      >
                        {resource}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wide">Focus Points:</h5>
                <ul className="space-y-2">
                  {day.documentationStudy.focusPoints.map((point, i) => (
                    <li key={i} className="text-sm text-muted-foreground leading-relaxed">
                      • {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          {/* Practice Exercises */}
          <Section icon={<Target className="w-5 h-5" />} title="Practice & Debugging" iconColor="text-primary">
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="p-5 rounded-xl bg-primary/5 border border-primary/20">
                <h5 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wide">Exercises:</h5>
                <ul className="space-y-2">
                  {day.practice.exercises.map((exercise, i) => (
                    <li key={i} className="text-sm text-foreground leading-relaxed">
                      • {exercise}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-5 rounded-xl bg-accent/5 border border-accent/20">
                <h5 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wide">
                  Debugging Challenges:
                </h5>
                <ul className="space-y-2">
                  {day.practice.debugging.map((challenge, i) => (
                    <li key={i} className="text-sm text-foreground leading-relaxed">
                      • {challenge}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          {/* Motivation */}
          <div className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-r from-primary/10 via-accent-purple/10 to-accent/10 border-2 border-primary/20 shadow-lg">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary via-accent-purple to-accent"></div>
            <p className="text-base text-foreground italic font-medium leading-relaxed pl-4">
              &ldquo;{day.motivation}&rdquo;
            </p>
          </div>

          {/* Self-Test Questions */}
          {day.selfTestQuestions && day.selfTestQuestions.length > 0 && (
            <Section icon={<Target className="w-5 h-5" />} title="Self-Test Questions" iconColor="text-accent-purple">
              <div className="space-y-4">
                {day.selfTestQuestions.map((q, i) => (
                  <SelfTestQuestion key={i} question={q.question} answer={q.answer} />
                ))}
              </div>
            </Section>
          )}

          {/* JavaScript Concept of the Day */}
          {day.javascriptConcept && (
            <Section icon={<Code className="w-5 h-5" />} title="JavaScript Concept of the Day" iconColor="text-accent">
              <div className="p-6 rounded-xl bg-gradient-to-br from-accent/10 to-amber-500/10 border border-accent/20">
                <h4 className="text-lg font-bold text-foreground mb-3">{day.javascriptConcept.name}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{day.javascriptConcept.explanation}</p>
              </div>
            </Section>
          )}

          {/* Daily Revision Drill */}
          {day.revisionDrill && day.revisionDrill.tasks.length > 0 && (
            <Section icon={<BookOpen className="w-5 h-5" />} title="10-Minute Revision Drill" iconColor="text-accent-teal">
              <ul className="space-y-3">
                {day.revisionDrill.tasks.map((task, i) => (
                  <li key={i} className="text-sm text-foreground flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                    <span className="text-accent-teal font-bold min-w-[24px]">{i + 1}.</span>
                    <span className="leading-relaxed">{task}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* Refactoring Tasks */}
          {day.refactoringTasks && day.refactoringTasks.length > 0 && (
            <Section icon={<Code className="w-5 h-5" />} title="Refactoring Tasks" iconColor="text-primary">
              <div className="space-y-4">
                {day.refactoringTasks.map((task, i) => (
                  <div key={i} className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                    <p className="text-sm text-foreground leading-relaxed">{task.description}</p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Build Guide Summary */}
          {day.buildGuideSummary && (
            <Section icon={<FolderTree className="w-5 h-5" />} title="Build Guide" iconColor="text-blue-500">
              {day.buildGuideSummary.folderStructure && (
                <div className="mb-4">
                  <h4 className="text-sm font-bold text-foreground mb-2">Folder Structure:</h4>
                  <pre className="p-4 rounded-lg bg-muted text-xs font-mono text-foreground overflow-x-auto border border-border">
                    {day.buildGuideSummary.folderStructure}
                  </pre>
                </div>
              )}
              {day.buildGuideSummary.keySteps.length > 0 && (
                <div className="mb-4">
                  <h4 className="text-sm font-bold text-foreground mb-3">Key Build Steps:</h4>
                  <ol className="space-y-2">
                    {day.buildGuideSummary.keySteps.map((step, i) => (
                      <li key={i} className="text-sm text-foreground flex items-start gap-3 p-3 rounded-lg bg-blue-500/5">
                        <span className="text-blue-500 font-bold min-w-[24px]">{i + 1}.</span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
              {day.buildGuideSummary.keyConceptsUsed && day.buildGuideSummary.keyConceptsUsed.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-foreground mb-2">Key Concepts:</h4>
                  <div className="flex flex-wrap gap-2">
                    {day.buildGuideSummary.keyConceptsUsed.map((concept, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 text-xs font-medium border border-blue-500/20">
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </Section>
          )}

          {/* Debugging Guide */}
          {day.debuggingGuide && day.debuggingGuide.length > 0 && (
            <Section icon={<Bug className="w-5 h-5" />} title="Common Issues & Fixes" iconColor="text-orange-500">
              <div className="space-y-3">
                {day.debuggingGuide.map((issue, i) => (
                  <div key={i} className="p-4 rounded-xl bg-orange-500/5 border border-orange-500/20">
                    <div className="flex items-start gap-3 mb-2">
                      <AlertCircle className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                      <p className="text-sm font-semibold text-foreground">{issue.symptom}</p>
                    </div>
                    <p className="text-sm text-muted-foreground ml-7 leading-relaxed">
                      <span className="font-medium text-green-600">Fix:</span> {issue.fix}
                    </p>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {/* Testing Checklist */}
          {day.testingChecklist && day.testingChecklist.length > 0 && (
            <Section icon={<CheckCircle2 className="w-5 h-5" />} title="Testing Checklist" iconColor="text-green-600">
              <ul className="space-y-2">
                {day.testingChecklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 p-3 rounded-lg bg-green-600/5 border border-green-600/10">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground leading-relaxed">{item.description}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* Notes */}
          <NotesSection day={day} onUpdate={onUpdate} />
        </div>
      )}
    </div>
  )
}

function SelfTestQuestion({ question, answer }: { question: string; answer: string }) {
  const [showAnswer, setShowAnswer] = useState(false)

  return (
    <div className="p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/30 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <p className="text-sm font-medium text-foreground leading-relaxed flex-1">{question}</p>
        <button
          onClick={() => setShowAnswer(!showAnswer)}
          className="text-xs font-bold text-primary hover:text-accent-purple transition-colors px-3 py-1 rounded-lg bg-primary/10 hover:bg-primary/20"
        >
          {showAnswer ? "Hide Answer" : "Show Answer"}
        </button>
      </div>
      {showAnswer && (
        <div className="mt-3 pt-3 border-t border-border/30 animate-in fade-in slide-in-from-top-1 duration-200">
          <p className="text-sm text-accent font-medium leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  )
}

function Section({
  icon,
  title,
  iconColor,
  children,
}: { icon: React.ReactNode; title: string; iconColor?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div
          className={`${iconColor || "text-primary"} p-2.5 rounded-xl bg-gradient-to-br from-primary/10 to-accent-purple/10`}
        >
          {icon}
        </div>
        <h4 className="font-bold text-lg text-foreground tracking-tight">{title}</h4>
      </div>
      <div className="pl-0">{children}</div>
    </div>
  )
}
