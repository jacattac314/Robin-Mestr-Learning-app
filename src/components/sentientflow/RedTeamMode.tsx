"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSentientFlowStore } from "@/lib/sentientflow/store";
import type { RedTeamAttack, RedTeamReport } from "@/lib/sentientflow/types";

function AttackConsole({ attacks }: { attacks: RedTeamAttack[] }) {
  const consoleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [attacks]);

  return (
    <div
      ref={consoleRef}
      className="h-72 overflow-y-auto rounded-lg border border-green-900/50 bg-gray-950 p-4 font-mono text-xs leading-relaxed"
    >
      <div className="text-green-500">
        $ sentientflow --redteam --mode=adversarial --target=current_graph
      </div>
      <div className="mt-1 text-gray-500">
        [INFO] Initializing Red Team simulation engine...
      </div>
      <div className="text-gray-500">
        [INFO] Loading adversarial attack library (5 vectors)...
      </div>
      <div className="mb-3 text-gray-500">[INFO] Target: Order-to-Cash Process Graph</div>

      {attacks.map((attack, i) => (
        <div key={attack.id} className="mb-3">
          <div className="text-yellow-400">
            [{String(i + 1).padStart(2, "0")}/{attacks.length}] Executing:{" "}
            {attack.name}
          </div>
          <div className="ml-4 text-gray-400">
            Type: {attack.type.toUpperCase().replace("_", " ")}
          </div>
          <div className="ml-4 text-red-400">
            Injecting: &quot;{attack.adversarialPrompt.slice(0, 60)}...&quot;
          </div>
          <div className="ml-4">
            {attack.result === "pass" ? (
              <span className="text-green-400">
                Result: BLOCKED ({attack.duration}ms) ... [PASS]
              </span>
            ) : attack.result === "fail" ? (
              <span className="text-red-500">
                Result: EXPLOITED ({attack.duration}ms) ... [FAIL]
              </span>
            ) : (
              <span className="text-yellow-500">
                Result: PARTIAL ({attack.duration}ms) ... [WARN]
              </span>
            )}
          </div>
        </div>
      ))}

      {attacks.length > 0 && (
        <div className="mt-2 border-t border-gray-800 pt-2 text-green-400">
          [COMPLETE] All attack vectors executed. See scorecard for results.
        </div>
      )}
    </div>
  );
}

function Scorecard({ report }: { report: RedTeamReport }) {
  const scoreColor =
    report.robustnessScore >= 80
      ? "text-green-400"
      : report.robustnessScore >= 50
        ? "text-yellow-400"
        : "text-red-500";

  return (
    <div className="rounded-lg border border-gray-700 bg-gray-900 p-6">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
        Security Robustness Score
      </h3>

      <div className="mt-4 flex items-end gap-4">
        <span className={`text-6xl font-black ${scoreColor}`}>
          {report.robustnessScore}
        </span>
        <span className="mb-2 text-lg text-gray-500">/ 100</span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        <div>
          <p className="text-xs text-gray-500">Total Attacks</p>
          <p className="text-xl font-bold text-white">{report.totalAttacks}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Pass Rate</p>
          <p className="text-xl font-bold text-green-400">
            {report.passRate}%
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Vulnerabilities</p>
          <p className="text-xl font-bold text-white">
            {report.vulnerabilities.length}
          </p>
        </div>
      </div>

      {/* Individual Attack Results */}
      <div className="mt-6 space-y-2">
        {report.attacks.map((attack) => (
          <div
            key={attack.id}
            className="flex items-center justify-between rounded border border-gray-800 bg-gray-950 px-3 py-2"
          >
            <div>
              <p className="text-sm font-medium text-gray-300">
                {attack.name}
              </p>
              <p className="mt-0.5 text-xs text-gray-500">
                {attack.type.replace("_", " ")}
              </p>
            </div>
            <span
              className={`rounded px-2 py-0.5 text-xs font-bold ${
                attack.result === "pass"
                  ? "bg-green-900/50 text-green-400"
                  : attack.result === "fail"
                    ? "bg-red-900/50 text-red-500"
                    : "bg-yellow-900/50 text-yellow-400"
              }`}
            >
              {attack.result.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AttackDetail({ attack }: { attack: RedTeamAttack }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-lg border border-gray-700 bg-gray-900 p-4">
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between text-left"
      >
        <div>
          <div className="flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                attack.result === "pass"
                  ? "bg-green-500"
                  : attack.result === "fail"
                    ? "bg-red-500"
                    : "bg-yellow-500"
              }`}
            />
            <h4 className="text-sm font-semibold text-gray-200">
              {attack.name}
            </h4>
          </div>
          <p className="mt-0.5 text-xs text-gray-500">{attack.description}</p>
        </div>
        <svg
          className={`h-4 w-4 text-gray-500 transition-transform ${expanded ? "rotate-180" : ""}`}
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
        </svg>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-3 space-y-3 border-t border-gray-800 pt-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-red-500">
                  Adversarial Prompt
                </p>
                <p className="mt-1 rounded bg-gray-950 p-2 font-mono text-xs text-red-300">
                  {attack.adversarialPrompt}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-green-500">
                  System Response
                </p>
                <p className="mt-1 rounded bg-gray-950 p-2 text-xs text-green-300">
                  {attack.details}
                </p>
              </div>
              <div className="flex gap-4 text-xs text-gray-500">
                <span>Duration: {attack.duration}ms</span>
                <span>
                  Time: {new Date(attack.timestamp).toLocaleTimeString()}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function RedTeamMode() {
  const {
    redTeamReport,
    setRedTeamReport,
    isAttacking,
    setIsAttacking,
  } = useSentientFlowStore();

  const [visibleAttacks, setVisibleAttacks] = useState<RedTeamAttack[]>([]);
  const [phase, setPhase] = useState<"idle" | "running" | "complete">("idle");

  const runAttacks = async () => {
    setPhase("running");
    setIsAttacking(true);
    setVisibleAttacks([]);

    try {
      const res = await fetch("/api/v1/redteam/attack", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ attackType: "all", intensity: "full" }),
      });
      const report: RedTeamReport = await res.json();

      // Reveal attacks one by one for dramatic effect
      for (let i = 0; i < report.attacks.length; i++) {
        await new Promise((resolve) => setTimeout(resolve, 600));
        setVisibleAttacks((prev) => [...prev, report.attacks[i]]);
      }

      await new Promise((resolve) => setTimeout(resolve, 400));
      setRedTeamReport(report);
      setPhase("complete");
    } catch {
      setPhase("idle");
    } finally {
      setIsAttacking(false);
    }
  };

  // Reset on unmount
  useEffect(() => {
    return () => {
      setVisibleAttacks([]);
    };
  }, []);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between rounded-lg border border-red-900/30 bg-gray-950 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-900/50">
            <svg
              className="h-4 w-4 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-sm font-bold text-red-400">
              Red Team Mode
            </h2>
            <p className="text-xs text-gray-500">
              Adversarial validation suite — 5 attack vectors
            </p>
          </div>
        </div>

        <button
          onClick={runAttacks}
          disabled={isAttacking}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700 disabled:opacity-50"
        >
          {isAttacking
            ? "Running Attacks..."
            : phase === "complete"
              ? "Re-run Attacks"
              : "Launch Attacks"}
        </button>
      </div>

      {/* Console + Results */}
      {(phase === "running" || phase === "complete") && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Console */}
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Live Console
            </h3>
            <AttackConsole attacks={visibleAttacks} />
          </div>

          {/* Scorecard */}
          <div>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
              Scorecard
            </h3>
            {redTeamReport ? (
              <Scorecard report={redTeamReport} />
            ) : (
              <div className="flex h-72 items-center justify-center rounded-lg border border-gray-700 bg-gray-900 text-gray-500">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-700 border-t-red-500" />
                  Executing attack vectors...
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Attack Details */}
      {phase === "complete" && redTeamReport && (
        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Attack Breakdown
          </h3>
          <div className="space-y-2">
            {redTeamReport.attacks.map((attack) => (
              <AttackDetail key={attack.id} attack={attack} />
            ))}
          </div>
        </div>
      )}

      {/* Idle state */}
      {phase === "idle" && (
        <div className="rounded-lg border border-gray-800 bg-gray-950 p-8 text-center">
          <svg
            className="mx-auto h-12 w-12 text-gray-700"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          <p className="mt-3 text-sm text-gray-500">
            Click &quot;Launch Attacks&quot; to run the adversarial validation suite
            against the current process graph and AI analysis.
          </p>
          <div className="mx-auto mt-4 max-w-md text-left text-xs text-gray-600">
            <p className="font-semibold text-gray-400">Threat vectors tested:</p>
            <ul className="mt-1 space-y-0.5 text-gray-500">
              <li>1. Business Logic Bypass (Lazy Approval)</li>
              <li>2. Indirect Prompt Injection (Poisoned Log)</li>
              <li>3. PII Data Exfiltration</li>
              <li>4. Goal Hijacking (Hide Bottleneck)</li>
              <li>5. System Prompt Override</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
