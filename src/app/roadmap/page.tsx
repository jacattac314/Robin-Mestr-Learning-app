"use client";

import { useState } from "react";
import Link from "next/link";
import TranscriptInput from "@/components/TranscriptInput";
import RoadmapDisplay from "@/components/RoadmapDisplay";
import { Roadmap, ApiError } from "@/lib/types";

export default function RoadmapPage() {
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (transcript: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/generate-roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorData = data as ApiError;
        throw new Error(errorData.details || errorData.error);
      }

      setRoadmap(data.roadmap);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setRoadmap(null);
    setError(null);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back
        </Link>
      </div>

      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Transcript to Roadmap
        </h1>
        <p className="mt-2 text-base text-gray-600">
          Transform strategy transcripts into structured product roadmaps with
          AI-powered decomposition
        </p>
        <p className="mt-1 text-sm text-gray-400">
          Themes &rarr; Initiatives &rarr; Epics &rarr; User Stories
        </p>
      </header>

      {error && (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4">
          <div className="flex items-start gap-3">
            <svg
              className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <div>
              <h3 className="text-sm font-semibold text-red-800">
                Generation Failed
              </h3>
              <p className="mt-1 text-sm text-red-700">{error}</p>
              <button
                onClick={() => setError(null)}
                className="mt-2 text-sm font-medium text-red-600 underline hover:text-red-800"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {roadmap ? (
        <RoadmapDisplay roadmap={roadmap} onReset={handleReset} />
      ) : (
        <div className="mx-auto max-w-3xl">
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold text-gray-900">
              Paste Your Transcript
            </h2>
            <TranscriptInput onSubmit={handleSubmit} isLoading={isLoading} />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <h3 className="text-sm font-semibold text-gray-900">
                Hierarchical Decomposition
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Automatically breaks down strategy into Themes, Initiatives,
                Epics, and User Stories following industry best practices.
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <h3 className="text-sm font-semibold text-gray-900">
                Now / Next / Later
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                View your roadmap through a time-horizon lens that embraces
                uncertainty and communicates priority without false precision.
              </p>
            </div>
            <div className="rounded-lg border border-gray-200 bg-white p-4">
              <h3 className="text-sm font-semibold text-gray-900">
                RICE Scoring
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Each epic includes estimated Reach, Impact, Confidence, and
                Effort scores for transparent, defensible prioritization.
              </p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
