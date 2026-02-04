"use client";

import { useState } from "react";

interface TranscriptInputProps {
  onSubmit: (transcript: string) => void;
  isLoading: boolean;
}

const PLACEHOLDER_TEXT = `Paste your transcript, meeting notes, or strategy document here...

Examples of what works well:
- Product strategy meeting notes
- Stakeholder interview transcripts
- Brainstorming session outputs
- Vision documents or memos
- Feature request compilations`;

export default function TranscriptInput({
  onSubmit,
  isLoading,
}: TranscriptInputProps) {
  const [transcript, setTranscript] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (transcript.trim().length >= 50) {
      onSubmit(transcript.trim());
    }
  };

  const wordCount = transcript.trim().split(/\s+/).filter(Boolean).length;
  const charCount = transcript.trim().length;
  const isValid = charCount >= 50;

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative">
        <textarea
          value={transcript}
          onChange={(e) => setTranscript(e.target.value)}
          placeholder={PLACEHOLDER_TEXT}
          rows={12}
          disabled={isLoading}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500"
        />
        <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
          <span>
            {wordCount} words, {charCount} characters
            {charCount > 0 && charCount < 50 && (
              <span className="ml-2 text-amber-600">
                (minimum 50 characters required)
              </span>
            )}
          </span>
          <button
            type="button"
            onClick={() => setTranscript("")}
            disabled={isLoading || transcript.length === 0}
            className="text-gray-400 hover:text-gray-600 disabled:invisible"
          >
            Clear
          </button>
        </div>
      </div>
      <button
        type="submit"
        disabled={isLoading || !isValid}
        className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
      >
        {isLoading ? (
          <>
            <svg
              className="mr-2 h-5 w-5 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Analyzing Transcript...
          </>
        ) : (
          "Generate Roadmap"
        )}
      </button>
    </form>
  );
}
