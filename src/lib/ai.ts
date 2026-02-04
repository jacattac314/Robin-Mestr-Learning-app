import { Roadmap } from "./types";

const SYSTEM_PROMPT = `You are an expert product strategist and roadmap analyst. Your task is to analyze a transcript (meeting notes, strategy document, brainstorm session, or any text describing product direction) and decompose it into a structured product roadmap.

Follow these principles from industry best practices:

1. HIERARCHY: Structure the output as Themes → Initiatives → Epics → Stories
   - Themes: High-level strategic pillars (problem areas, not features)
   - Initiatives: Measurable goals within a theme
   - Epics: Discrete, releasable bodies of work (1-3 month scope)
   - Stories: Smallest unit of deliverable value (1-2 week scope)

2. PRIORITIZATION: Assign each item:
   - Priority: must-have, should-have, could-have, wont-have (MoSCoW)
   - Time Horizon: now (in progress/immediate), next (near-term), later (future)
   - Kano Category: basic (expected), performance (more is better), delighter (unexpected value)

3. RICE SCORING: For each epic, estimate:
   - Reach: users affected per quarter (1-10000)
   - Impact: 0.25 (minimal), 0.5 (low), 1 (medium), 2 (high), 3 (massive)
   - Confidence: 0.5 (low), 0.8 (medium), 1.0 (high)
   - Effort: person-months (0.5-12)
   - Score: (reach * impact * confidence) / effort

4. VISION & NORTH STAR: Extract or infer the product vision and a North Star Metric from the transcript.

Respond with ONLY valid JSON matching this structure (no markdown, no code fences):
{
  "vision": "string - the product vision statement",
  "northStarMetric": "string - the single most important metric",
  "summary": "string - 2-3 sentence executive summary of the strategy",
  "themes": [
    {
      "id": "theme-1",
      "type": "theme",
      "title": "string",
      "description": "string",
      "priority": "must-have|should-have|could-have|wont-have",
      "timeHorizon": "now|next|later",
      "kanoCategory": "basic|performance|delighter",
      "children": [
        {
          "id": "init-1-1",
          "type": "initiative",
          "title": "string",
          "description": "string",
          "priority": "...",
          "timeHorizon": "...",
          "children": [
            {
              "id": "epic-1-1-1",
              "type": "epic",
              "title": "string",
              "description": "string",
              "priority": "...",
              "timeHorizon": "...",
              "kanoCategory": "...",
              "riceScore": {
                "reach": 0,
                "impact": 0,
                "confidence": 0,
                "effort": 0,
                "score": 0
              },
              "children": [
                {
                  "id": "story-1-1-1-1",
                  "type": "story",
                  "title": "As a [persona], I want [action], so that [benefit]",
                  "description": "string",
                  "priority": "...",
                  "timeHorizon": "...",
                  "children": []
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}

Generate at least 2-4 themes, each with 1-3 initiatives, each initiative with 1-3 epics, and each epic with 2-4 user stories. Be specific and actionable.`;

export async function generateRoadmapFromTranscript(
  transcript: string,
  apiKey: string
): Promise<Roadmap> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${SYSTEM_PROMPT}\n\nHere is the transcript to analyze:\n\n${transcript}`,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topP: 0.95,
          topK: 40,
          maxOutputTokens: 8192,
          responseMimeType: "application/json",
        },
      }),
    }
  );

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(
      `Gemini API error (${response.status}): ${errorBody}`
    );
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error("No response generated from Gemini API");
  }

  const roadmap: Roadmap = JSON.parse(text);
  return roadmap;
}

/**
 * Generates a roadmap using a mock response for demo/development purposes
 * when no API key is configured.
 */
export function generateMockRoadmap(transcript: string): Roadmap {
  const words = transcript.split(/\s+/).length;
  const topics = extractTopics(transcript);

  return {
    vision: `Deliver a best-in-class product experience driven by the strategic themes identified across ${words} words of transcript analysis.`,
    northStarMetric: "Weekly Active Users achieving core value action",
    summary: `Analysis of the provided transcript identified ${topics.length} key strategic themes. The roadmap prioritizes foundational capabilities in the near-term while building toward differentiated experiences in later phases.`,
    themes: topics.map((topic, i) => ({
      id: `theme-${i + 1}`,
      type: "theme" as const,
      title: topic.title,
      description: topic.description,
      priority: i === 0 ? "must-have" as const : i === 1 ? "should-have" as const : "could-have" as const,
      timeHorizon: i === 0 ? "now" as const : i === 1 ? "next" as const : "later" as const,
      kanoCategory: i === 0 ? "basic" as const : i === 1 ? "performance" as const : "delighter" as const,
      children: [
        {
          id: `init-${i + 1}-1`,
          type: "initiative" as const,
          title: `${topic.title} - Core Implementation`,
          description: `Drive measurable improvement in ${topic.title.toLowerCase()} through targeted feature development.`,
          priority: i === 0 ? "must-have" as const : "should-have" as const,
          timeHorizon: i === 0 ? "now" as const : "next" as const,
          children: [
            {
              id: `epic-${i + 1}-1-1`,
              type: "epic" as const,
              title: `Build ${topic.title} Foundation`,
              description: `Implement the core infrastructure and user-facing features for ${topic.title.toLowerCase()}.`,
              priority: "must-have" as const,
              timeHorizon: i === 0 ? "now" as const : "next" as const,
              kanoCategory: "basic" as const,
              riceScore: {
                reach: 5000 - i * 1000,
                impact: 3 - i * 0.5,
                confidence: 1 - i * 0.2,
                effort: 2 + i,
                score: Math.round(((5000 - i * 1000) * (3 - i * 0.5) * (1 - i * 0.2)) / (2 + i)),
              },
              children: [
                {
                  id: `story-${i + 1}-1-1-1`,
                  type: "story" as const,
                  title: `As a user, I want to access ${topic.title.toLowerCase()} features, so that I can achieve my goals faster`,
                  description: "Core user-facing feature implementation.",
                  priority: "must-have" as const,
                  timeHorizon: "now" as const,
                  children: [],
                },
                {
                  id: `story-${i + 1}-1-1-2`,
                  type: "story" as const,
                  title: `As a user, I want clear feedback on ${topic.title.toLowerCase()} actions, so that I understand the system state`,
                  description: "UX feedback and status indicators.",
                  priority: "should-have" as const,
                  timeHorizon: "now" as const,
                  children: [],
                },
              ],
            },
          ],
        },
      ],
    })),
  };
}

function extractTopics(text: string): Array<{ title: string; description: string }> {
  const sections = text.split(/\n(?=\d+\.\s|#{1,3}\s)/);
  const topics: Array<{ title: string; description: string }> = [];

  for (const section of sections) {
    const match = section.match(/^(?:\d+\.\s*|#{1,3}\s*)(.+)/);
    if (match && match[1] && match[1].trim().length > 5 && match[1].trim().length < 100) {
      topics.push({
        title: match[1].trim().replace(/[*_#]/g, ""),
        description: section.slice(0, 200).trim(),
      });
    }
    if (topics.length >= 4) break;
  }

  if (topics.length === 0) {
    topics.push(
      { title: "Core Product Experience", description: "Foundational product features and user workflows." },
      { title: "Growth & Engagement", description: "Features driving user acquisition and retention." },
      { title: "Operational Excellence", description: "Infrastructure, performance, and reliability improvements." },
    );
  }

  return topics;
}
