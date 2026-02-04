"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useSentientFlowStore } from "@/lib/sentientflow/store";
import { DEMO_CSV } from "@/lib/sentientflow/mock-data";

export default function FileUpload() {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const store = useSentientFlowStore();

  const handleFile = async (file: File) => {
    setError(null);
    store.setIsProcessing(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const uploadRes = await fetch("/api/v1/upload", {
        method: "POST",
        body: formData,
      });
      const uploadData = await uploadRes.json();

      if (!uploadRes.ok) {
        throw new Error(uploadData.error);
      }

      store.setFileName(uploadData.fileName);

      // Fetch process graph
      const graphRes = await fetch("/api/v1/process/graph?threshold=0.9");
      const graphData = await graphRes.json();
      store.setProcessGraph(graphData);

      // Trigger analysis
      const analysisRes = await fetch("/api/v1/analysis/bottleneck", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ processId: uploadData.processId }),
      });
      const analysisData = await analysisRes.json();
      store.setDashboardData(analysisData.dashboard);
      store.setAIAnalysis(analysisData.analysis);

      store.setView("workspace");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      store.setIsProcessing(false);
    }
  };

  const handleDemoLoad = async () => {
    const blob = new Blob([DEMO_CSV], { type: "text/csv" });
    const file = new File([blob], "demo-order-to-cash.csv", {
      type: "text/csv",
    });
    await handleFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  return (
    <div className="mx-auto max-w-2xl">
      {/* Drop Zone */}
      <motion.div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        className={`cursor-pointer rounded-xl border-2 border-dashed p-12 text-center transition-colors ${
          isDragging
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 bg-white hover:border-gray-400 hover:bg-gray-50"
        }`}
        whileHover={{ scale: 1.005 }}
        whileTap={{ scale: 0.995 }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,.xes"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />

        {store.isProcessing ? (
          <div className="flex flex-col items-center gap-4">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
            <p className="text-sm text-gray-600">
              Parsing event log and mining process graph...
            </p>
          </div>
        ) : (
          <>
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
              />
            </svg>
            <p className="mt-4 text-base font-medium text-gray-700">
              Drop your event log here, or click to browse
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Supports .csv (CaseID, Activity, Timestamp) and .xes formats
            </p>
          </>
        )}
      </motion.div>

      {error && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Demo Button */}
      <div className="mt-6 text-center">
        <p className="mb-2 text-xs text-gray-400">
          No data? Try our built-in demo
        </p>
        <button
          onClick={handleDemoLoad}
          disabled={store.isProcessing}
          className="rounded-lg bg-gray-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800 disabled:opacity-50"
        >
          Load Demo: Order-to-Cash Process
        </button>
      </div>
    </div>
  );
}
