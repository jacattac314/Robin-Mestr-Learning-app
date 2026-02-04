"use client";

import { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import { useSentientFlowStore } from "@/lib/sentientflow/store";
import type { ProcessNode as ProcessNodeType } from "@/lib/sentientflow/types";

type ProcessNodeData = ProcessNodeType & { label: string };

function getBottleneckColor(score: number): string {
  if (score >= 0.7) return "border-red-500 bg-red-50";
  if (score >= 0.4) return "border-yellow-500 bg-yellow-50";
  return "border-green-500 bg-green-50";
}

function getBottleneckBg(score: number): string {
  if (score >= 0.7) return "bg-red-500";
  if (score >= 0.4) return "bg-yellow-500";
  return "bg-green-500";
}

function ProcessNodeComponent({ data, id }: NodeProps) {
  const nodeData = data as unknown as ProcessNodeData;
  const { selectedNodeId, setSelectedNodeId, hoveredNodeId, setHoveredNodeId } =
    useSentientFlowStore();

  const isSelected = selectedNodeId === id;
  const isHovered = hoveredNodeId === id;

  return (
    <div
      className={`group relative min-w-[180px] rounded-lg border-2 px-4 py-3 shadow-md transition-all ${getBottleneckColor(nodeData.bottleneckScore)} ${
        isSelected ? "ring-2 ring-blue-500 ring-offset-2" : ""
      } ${isHovered ? "scale-105 shadow-lg" : ""}`}
      onClick={() => setSelectedNodeId(isSelected ? null : id)}
      onMouseEnter={() => setHoveredNodeId(id)}
      onMouseLeave={() => setHoveredNodeId(null)}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="!h-3 !w-3 !border-2 !border-gray-400 !bg-white"
      />

      {/* Red Team Badge */}
      {nodeData.redTeamAlerts > 0 && (
        <div className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white shadow">
          {nodeData.redTeamAlerts}
        </div>
      )}

      {/* Activity Name */}
      <div className="text-sm font-semibold text-gray-900">
        {nodeData.activity}
      </div>

      {/* Stats Row */}
      <div className="mt-1.5 flex items-center gap-2 text-[11px] text-gray-600">
        <span>Avg: {nodeData.avgDuration}h</span>
        <span className="text-gray-300">|</span>
        <span>{nodeData.frequency.toLocaleString()} cases</span>
      </div>

      {/* Bottleneck Indicator */}
      <div className="mt-2 flex items-center gap-1.5">
        <div className="h-1.5 flex-1 rounded-full bg-gray-200">
          <div
            className={`h-1.5 rounded-full transition-all ${getBottleneckBg(nodeData.bottleneckScore)}`}
            style={{ width: `${nodeData.bottleneckScore * 100}%` }}
          />
        </div>
        <span className="text-[10px] font-medium text-gray-500">
          {(nodeData.bottleneckScore * 100).toFixed(0)}%
        </span>
      </div>

      {/* Critical Path Indicator */}
      {nodeData.onCriticalPath && (
        <div className="mt-1.5 text-[10px] font-medium uppercase tracking-wider text-red-600">
          Critical Path
        </div>
      )}

      <Handle
        type="source"
        position={Position.Right}
        className="!h-3 !w-3 !border-2 !border-gray-400 !bg-white"
      />
    </div>
  );
}

export default memo(ProcessNodeComponent);
