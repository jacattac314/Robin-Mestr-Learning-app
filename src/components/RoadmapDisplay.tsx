"use client";

import { useState } from "react";
import { Roadmap, RoadmapItem, TimeHorizon } from "@/lib/types";
import RoadmapNode from "./RoadmapNode";

interface RoadmapDisplayProps {
  roadmap: Roadmap;
  onReset: () => void;
}

type ViewMode = "hierarchy" | "timeline";

function flattenByHorizon(
  items: RoadmapItem[],
  horizon: TimeHorizon
): RoadmapItem[] {
  const result: RoadmapItem[] = [];

  function collect(item: RoadmapItem) {
    if (item.timeHorizon === horizon) {
      result.push(item);
    }
    item.children?.forEach(collect);
  }

  items.forEach(collect);
  return result;
}

export default function RoadmapDisplay({
  roadmap,
  onReset,
}: RoadmapDisplayProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("hierarchy");

  const nowItems = flattenByHorizon(roadmap.themes, "now");
  const nextItems = flattenByHorizon(roadmap.themes, "next");
  const laterItems = flattenByHorizon(roadmap.themes, "later");

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-6 rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Generated Roadmap
            </h2>
            <p className="mt-1 text-sm text-gray-500">{roadmap.summary}</p>
          </div>
          <button
            onClick={onReset}
            className="flex-shrink-0 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
          >
            New Analysis
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-blue-600">
              Product Vision
            </h3>
            <p className="mt-1 text-sm text-gray-800">{roadmap.vision}</p>
          </div>
          <div className="rounded-lg bg-gradient-to-br from-emerald-50 to-teal-50 p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
              North Star Metric
            </h3>
            <p className="mt-1 text-sm text-gray-800">
              {roadmap.northStarMetric}
            </p>
          </div>
        </div>
      </div>

      {/* View Toggle */}
      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setViewMode("hierarchy")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            viewMode === "hierarchy"
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Hierarchy View
        </button>
        <button
          onClick={() => setViewMode("timeline")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            viewMode === "timeline"
              ? "bg-gray-900 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Now / Next / Later
        </button>
      </div>

      {/* Views */}
      {viewMode === "hierarchy" ? (
        <div className="space-y-2">
          {roadmap.themes.map((theme) => (
            <RoadmapNode key={theme.id} item={theme} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Now Column */}
          <div className="rounded-lg border border-green-200 bg-green-50/50 p-4">
            <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-green-800">
              <span className="inline-block h-3 w-3 rounded-full bg-green-500" />
              Now
              <span className="ml-auto text-xs font-normal text-green-600">
                {nowItems.length} items
              </span>
            </h3>
            {nowItems.length > 0 ? (
              <div className="space-y-2">
                {nowItems.map((item) => (
                  <RoadmapNode key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">No items in this horizon</p>
            )}
          </div>

          {/* Next Column */}
          <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-4">
            <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-blue-800">
              <span className="inline-block h-3 w-3 rounded-full bg-blue-500" />
              Next
              <span className="ml-auto text-xs font-normal text-blue-600">
                {nextItems.length} items
              </span>
            </h3>
            {nextItems.length > 0 ? (
              <div className="space-y-2">
                {nextItems.map((item) => (
                  <RoadmapNode key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">No items in this horizon</p>
            )}
          </div>

          {/* Later Column */}
          <div className="rounded-lg border border-purple-200 bg-purple-50/50 p-4">
            <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-purple-800">
              <span className="inline-block h-3 w-3 rounded-full bg-purple-500" />
              Later
              <span className="ml-auto text-xs font-normal text-purple-600">
                {laterItems.length} items
              </span>
            </h3>
            {laterItems.length > 0 ? (
              <div className="space-y-2">
                {laterItems.map((item) => (
                  <RoadmapNode key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">No items in this horizon</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
