# Curriculum Data Template

Use this template to add days to your curriculum. Copy the day object and fill in your content.

## Quick Start Template (Minimal)

```json
{
  "days": [
    {
      "dayNumber": 1,
      "title": "Your Day Title",
      "completed": false,
      "badge": "Badge Name",
      "video": {
        "youtubeId": "VIDEO_ID_HERE",
        "timestamps": [
          { "label": "Intro", "start": 0, "end": 600, "description": "Introduction" }
        ]
      },
      "schedule": [
        { "start": "09:00", "end": "10:30", "title": "Morning Session" }
      ],
      "topics": ["Topic 1", "Topic 2"],
      "milestones": ["Milestone 1"],
      "mainProject": {
        "title": "Main Project Name",
        "description": "What you'll build",
        "steps": ["Step 1", "Step 2"]
      },
      "microProject": {
        "title": "Quick Practice",
        "goal": "What to practice",
        "durationMin": 30,
        "steps": ["Step 1"]
      },
      "documentationStudy": {
        "resources": ["https://example.com"],
        "focusPoints": ["Key concept"]
      },
      "practice": {
        "exercises": ["Exercise 1"]
      },
      "motivation": "Your motivational quote",
      "notes": "",
      "endOfDaySummaryTemplate": {
        "completedTasks": [],
        "challengesFaced": "",
        "lessonsLearned": "",
        "tomorrowGoals": []
      }
    }
  ]
}
```

## Full Template (All Optional Fields)

```json
{
  "dayNumber": 1,
  "title": "Day Title",
  "completed": false,
  "badge": "Badge Name",
  
  "video": {
    "youtubeId": "YOUR_VIDEO_ID",
    "timestamps": [
      { "label": "Section 1", "start": 0, "end": 1800, "description": "What's covered" }
    ]
  },
  
  "schedule": [
    { "start": "09:00", "end": "10:30", "title": "Session Name" }
  ],
  
  "topics": ["Topic 1", "Topic 2"],
  "milestones": ["What you'll accomplish"],
  
  "mainProject": {
    "title": "Project Title",
    "description": "Description",
    "steps": ["Step by step instructions"]
  },
  
  "microProject": {
    "title": "Quick Project",
    "goal": "Practice goal",
    "durationMin": 45,
    "steps": ["Build steps"]
  },
  
  "buildGuideSummary": {
    "folderStructure": "/project\n  ├── index.html\n  └── style.css",
    "keySteps": ["Key build steps"],
    "keyConceptsUsed": ["Concepts"]
  },
  
  "debuggingGuide": [
    { "symptom": "Error description", "fix": "How to fix" }
  ],
  
  "testingChecklist": [
    { "description": "What to test", "checked": false }
  ],
  
  "selfTestQuestions": [
    { "question": "Question?", "answer": "Answer" }
  ],
  
  "javascriptConcept": {
    "name": "Concept Name",
    "explanation": "Explanation"
  },
  
  "revisionDrill": {
    "tasks": ["What to review"]
  },
  
  "documentationStudy": {
    "resources": ["URL"],
    "focusPoints": ["What to focus on"]
  },
  
  "practice": {
    "exercises": ["Practice task"]
  },
  
  "motivation": "Motivational quote",
  "notes": "",
  
  "endOfDaySummaryTemplate": {
    "completedTasks": [],
    "challengesFaced": "",
    "lessonsLearned": "",
    "tomorrowGoals": []
  }
}
```

## Field Explanations

### Required Fields
- `dayNumber` - Day number (1-14)
- `title` - Day title/name
- `completed` - false by default
- `badge` - Achievement badge name

### Video Section
- `youtubeId` - YouTube video ID (from URL)
- `timestamps` - Array of video segments with start/end times in seconds

### Optional Sections
All other fields are optional. Include only what you need!

### Pro Tips
1. **YouTube ID**: From `youtube.com/watch?v=ABC123`, use `ABC123`
2. **Timestamps**: In seconds (60 = 1 minute, 3600 = 1 hour)
3. **Schedule**: Use 24-hour format (09:00, 14:30, etc.)
4. **Copy & Paste**: Copy a day object, change `dayNumber`, update content

## Example: Day 1 HTML Basics

```json
{
  "dayNumber": 1,
  "title": "HTML & CSS Fundamentals",
  "completed": false,
  "badge": "HTML Master",
  "video": {
    "youtubeId": "ZxKM3DCV2kE",
    "timestamps": [
      { "label": "HTML Basics", "start": 0, "end": 5400, "description": "Tags, elements, structure" },
      { "label": "CSS Styling", "start": 5400, "end": 10800, "description": "Colors, fonts, layout" }
    ]
  },
  "topics": ["HTML Tags", "CSS Selectors", "Box Model"],
  "motivation": "Every expert was once a beginner. Start building!",
  "selfTestQuestions": [
    { "question": "What does HTML stand for?", "answer": "HyperText Markup Language" }
  ]
}
```

## Usage

1. Open `data/curriculum.json`
2. Copy a day template
3. Add to the `days` array
4. Fill in your content
5. Save the file
