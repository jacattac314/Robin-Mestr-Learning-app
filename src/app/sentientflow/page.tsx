"use client";

import { useSentientFlowStore } from "@/lib/sentientflow/store";
import FileUpload from "@/components/sentientflow/FileUpload";
import ProcessVisualizer from "@/components/sentientflow/ProcessVisualizer";
import RootCauseDashboard from "@/components/sentientflow/RootCauseDashboard";
import ThinkingAccordion from "@/components/sentientflow/ThinkingAccordion";
import RedTeamMode from "@/components/sentientflow/RedTeamMode";
import type { WorkspaceTab } from "@/lib/sentientflow/types";

const tabs: { id: WorkspaceTab; label: string; icon: React.ReactNode }[] = [
  {
    id: "visualizer",
    label: "Process Visualizer",
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
      </svg>
    ),
  },
  {
    id: "dashboard",
    label: "Root Cause Dashboard",
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    id: "redteam",
    label: "Red Team",
    icon: (
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

function UploadView() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          SentientFlow AI
        </h1>
        <p className="mt-2 text-base text-gray-600">
          Autonomous Process Engineering &amp; Adversarial Validation Platform
        </p>
        <p className="mt-1 text-sm text-gray-400">
          Upload an event log to mine, visualize, and stress-test your business
          process
        </p>
      </div>

      <div className="mt-12">
        <FileUpload />
      </div>

      {/* Feature cards */}
      <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
            <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h3 className="mt-3 text-sm font-semibold text-gray-900">
            Process Mining
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            Heuristic Miner algorithm reconstructs process graphs from raw event
            logs, filtering noise automatically.
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100">
            <svg className="h-4 w-4 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="mt-3 text-sm font-semibold text-gray-900">
            Bottleneck Detection
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            Critical Path Analysis with Weighted Directed Graphs identifies
            constraints with mathematical precision.
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-100">
            <svg className="h-4 w-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <h3 className="mt-3 text-sm font-semibold text-gray-900">
            Chain of Thought
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            Glass Box AI reasoning with evidence-linked deductions — every
            recommendation shows its work.
          </p>
        </div>

        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100">
            <svg className="h-4 w-4 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h3 className="mt-3 text-sm font-semibold text-gray-900">
            Red Team Mode
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            Automated adversarial validation testing prompt injection, logic
            bypass, and PII exfiltration attacks.
          </p>
        </div>
      </div>
    </div>
  );
}

function WorkspaceView() {
  const { activeTab, setActiveTab, fileName, setView, redTeamActive } =
    useSentientFlowStore();

  const isRedTeamTab = activeTab === "redteam";

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        isRedTeamTab ? "bg-gray-950" : "bg-gray-50"
      }`}
    >
      {/* Top Bar */}
      <div
        className={`border-b px-4 py-2 ${
          isRedTeamTab
            ? "border-gray-800 bg-gray-900"
            : "border-gray-200 bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setView("upload")}
              className={`rounded p-1.5 transition-colors ${
                isRedTeamTab
                  ? "text-gray-400 hover:bg-gray-800 hover:text-gray-200"
                  : "text-gray-500 hover:bg-gray-100 hover:text-gray-700"
              }`}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </button>
            <div>
              <h1
                className={`text-sm font-bold ${
                  isRedTeamTab ? "text-gray-200" : "text-gray-900"
                }`}
              >
                SentientFlow AI
              </h1>
              {fileName && (
                <p
                  className={`text-xs ${
                    isRedTeamTab ? "text-gray-500" : "text-gray-400"
                  }`}
                >
                  {fileName}
                </p>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === tab.id
                    ? isRedTeamTab
                      ? "bg-red-900/50 text-red-400"
                      : "bg-gray-900 text-white"
                    : isRedTeamTab
                      ? "text-gray-500 hover:bg-gray-800 hover:text-gray-300"
                      : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-4">
        {activeTab === "visualizer" && (
          <div className="space-y-4">
            <ProcessVisualizer />
            <ThinkingAccordion />
          </div>
        )}
        {activeTab === "dashboard" && <RootCauseDashboard />}
        {activeTab === "redteam" && <RedTeamMode />}
      </div>
    </div>
  );
}

export default function SentientFlowPage() {
  const { view } = useSentientFlowStore();

  if (view === "workspace") {
    return <WorkspaceView />;
  }

  return <UploadView />;
}
