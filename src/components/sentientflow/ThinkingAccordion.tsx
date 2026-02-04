"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useSentientFlowStore } from "@/lib/sentientflow/store";

const confidenceColors = {
  High: "bg-green-100 text-green-700",
  Medium: "bg-yellow-100 text-yellow-700",
  Low: "bg-red-100 text-red-700",
};

export default function ThinkingAccordion() {
  const {
    aiAnalysis,
    cotExpanded,
    setCotExpanded,
    setSelectedNodeId,
    processGraph,
    setActiveTab,
  } = useSentientFlowStore();

  if (!aiAnalysis) return null;

  // Try to resolve node IDs from evidence references
  const handleEvidenceClick = (evidenceRef: string) => {
    if (!processGraph) return;
    // Find a node that matches the evidence reference
    const node = processGraph.nodes.find(
      (n) =>
        evidenceRef.toLowerCase().includes(n.id.toLowerCase()) ||
        evidenceRef.toLowerCase().includes(n.activity.toLowerCase())
    );
    if (node) {
      setSelectedNodeId(node.id);
      setActiveTab("visualizer");
    }
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white">
      {/* Final Analysis Summary */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-900">AI Analysis</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-700">
          {aiAnalysis.final_analysis}
        </p>

        {/* Suggested Actions */}
        <div className="mt-4">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Suggested Actions
          </h4>
          <ul className="mt-2 space-y-1.5">
            {aiAnalysis.suggested_actions.map((action, i) => (
              <li
                key={i}
                className="flex gap-2 text-sm text-gray-700"
              >
                <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 text-[10px] font-bold text-blue-700">
                  {i + 1}
                </span>
                {action}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Expand Toggle */}
      <div className="border-t border-gray-200">
        <button
          onClick={() => setCotExpanded(!cotExpanded)}
          className="flex w-full items-center justify-between px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          <span className="flex items-center gap-2">
            <svg
              className="h-4 w-4 text-blue-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            View Chain of Thought ({aiAnalysis.chain_of_thought.length} steps)
          </span>
          <motion.svg
            animate={{ rotate: cotExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="h-4 w-4 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </motion.svg>
        </button>

        <AnimatePresence>
          {cotExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="border-t border-gray-100 px-4 pb-4 pt-2">
                {/* Timeline */}
                <div className="relative ml-4 space-y-0">
                  {aiAnalysis.chain_of_thought.map((step, i) => {
                    const isLast =
                      i === aiAnalysis.chain_of_thought.length - 1;
                    return (
                      <div key={step.step_id} className="relative pb-6">
                        {/* Vertical connector */}
                        {!isLast && (
                          <div className="absolute left-[7px] top-6 h-full w-0.5 bg-gray-200" />
                        )}

                        <div className="flex gap-3">
                          {/* Step dot */}
                          <div className="relative z-10 mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-blue-500">
                            <span className="text-[8px] font-bold text-white">
                              {step.step_id}
                            </span>
                          </div>

                          {/* Step content */}
                          <div className="flex-1 rounded-lg border border-gray-100 bg-gray-50 p-3">
                            <p className="text-sm leading-relaxed text-gray-800">
                              {step.logic}
                            </p>

                            <div className="mt-2 flex flex-wrap items-center gap-2">
                              <button
                                onClick={() =>
                                  handleEvidenceClick(step.evidence_ref)
                                }
                                className="rounded bg-blue-50 px-2 py-0.5 text-xs font-mono text-blue-700 transition-colors hover:bg-blue-100"
                                title="Click to highlight node in visualizer"
                              >
                                {step.evidence_ref}
                              </button>
                              {step.confidence && (
                                <span
                                  className={`rounded px-2 py-0.5 text-xs font-medium ${confidenceColors[step.confidence]}`}
                                >
                                  {step.confidence}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
