"use client";

import { useState } from "react";
import { RoadmapItem } from "@/lib/types";

interface RoadmapNodeProps {
  item: RoadmapItem;
  depth?: number;
}

const TYPE_STYLES: Record<
  string,
  { bg: string; border: string; badge: string; label: string }
> = {
  theme: {
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    badge: "bg-indigo-100 text-indigo-800",
    label: "Theme",
  },
  initiative: {
    bg: "bg-sky-50",
    border: "border-sky-200",
    badge: "bg-sky-100 text-sky-800",
    label: "Initiative",
  },
  epic: {
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    badge: "bg-emerald-100 text-emerald-800",
    label: "Epic",
  },
  story: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    badge: "bg-amber-100 text-amber-800",
    label: "Story",
  },
};

const PRIORITY_STYLES: Record<string, string> = {
  "must-have": "bg-red-100 text-red-800",
  "should-have": "bg-orange-100 text-orange-800",
  "could-have": "bg-yellow-100 text-yellow-700",
  "wont-have": "bg-gray-100 text-gray-600",
};

const HORIZON_STYLES: Record<string, string> = {
  now: "bg-green-100 text-green-800",
  next: "bg-blue-100 text-blue-800",
  later: "bg-purple-100 text-purple-800",
};

export default function RoadmapNode({ item, depth = 0 }: RoadmapNodeProps) {
  const [isExpanded, setIsExpanded] = useState(depth < 2);
  const style = TYPE_STYLES[item.type] || TYPE_STYLES.theme;
  const hasChildren = item.children && item.children.length > 0;

  return (
    <div className={`${depth > 0 ? "ml-4 border-l-2 border-gray-200 pl-4" : ""}`}>
      <div
        className={`mt-2 rounded-lg border ${style.border} ${style.bg} p-3 transition-shadow hover:shadow-md`}
      >
        <div className="flex items-start gap-2">
          {hasChildren && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded text-gray-500 hover:bg-gray-200"
              aria-label={isExpanded ? "Collapse" : "Expand"}
            >
              <svg
                className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-90" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${style.badge}`}
              >
                {style.label}
              </span>
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${PRIORITY_STYLES[item.priority] || ""}`}
              >
                {item.priority}
              </span>
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${HORIZON_STYLES[item.timeHorizon] || ""}`}
              >
                {item.timeHorizon}
              </span>
              {item.kanoCategory && (
                <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                  {item.kanoCategory}
                </span>
              )}
            </div>
            <h3 className="mt-1 text-sm font-semibold text-gray-900">
              {item.title}
            </h3>
            <p className="mt-0.5 text-xs text-gray-600">{item.description}</p>

            {item.riceScore && (
              <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-500">
                <span>
                  Reach: <strong>{item.riceScore.reach}</strong>
                </span>
                <span>
                  Impact: <strong>{item.riceScore.impact}</strong>
                </span>
                <span>
                  Confidence: <strong>{item.riceScore.confidence}</strong>
                </span>
                <span>
                  Effort: <strong>{item.riceScore.effort}</strong>
                </span>
                <span className="font-semibold text-gray-700">
                  RICE Score: {item.riceScore.score.toLocaleString()}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {isExpanded && hasChildren && (
        <div className="mt-1">
          {item.children.map((child) => (
            <RoadmapNode key={child.id} item={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
