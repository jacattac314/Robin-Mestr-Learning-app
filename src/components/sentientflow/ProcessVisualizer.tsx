"use client";

import { useCallback, useEffect, useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  MarkerType,
  BackgroundVariant,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import dagre from "dagre";
import { useSentientFlowStore } from "@/lib/sentientflow/store";
import ProcessNodeComponent from "./ProcessNode";
import type { ProcessGraph, ProcessNode } from "@/lib/sentientflow/types";

const NODE_WIDTH = 200;
const NODE_HEIGHT = 100;

const nodeTypes = { process: ProcessNodeComponent };

function buildDagreLayout(graph: ProcessGraph) {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  g.setGraph({ rankdir: "LR", nodesep: 60, ranksep: 120 });

  graph.nodes.forEach((node) => {
    g.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  });

  graph.edges.forEach((edge) => {
    g.setEdge(edge.source, edge.target);
  });

  dagre.layout(g);

  const flowNodes: Node[] = graph.nodes.map((node) => {
    const pos = g.node(node.id);
    return {
      id: node.id,
      type: "process",
      position: { x: pos.x - NODE_WIDTH / 2, y: pos.y - NODE_HEIGHT / 2 },
      data: { ...node, label: node.activity },
    };
  });

  const maxFrequency = Math.max(...graph.edges.map((e) => e.frequency));

  const flowEdges: Edge[] = graph.edges.map((edge) => {
    const width = Math.max(1.5, (edge.frequency / maxFrequency) * 6);
    const isCritical = edge.onCriticalPath;

    return {
      id: `${edge.source}-${edge.target}`,
      source: edge.source,
      target: edge.target,
      animated: isCritical,
      style: {
        strokeWidth: width,
        stroke: isCritical ? "#ef4444" : "#94a3b8",
      },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: isCritical ? "#ef4444" : "#94a3b8",
        width: 16,
        height: 16,
      },
      label: `${edge.avgTransitionTime}h`,
      labelStyle: {
        fontSize: 10,
        fill: "#6b7280",
      },
      labelBgStyle: {
        fill: "#ffffff",
        fillOpacity: 0.8,
      },
    };
  });

  return { flowNodes, flowEdges };
}

interface NodeDetailSidebarProps {
  node: ProcessNode;
  onClose: () => void;
}

function NodeDetailSidebar({ node, onClose }: NodeDetailSidebarProps) {
  return (
    <div className="absolute right-0 top-0 z-20 h-full w-80 overflow-y-auto border-l border-gray-200 bg-white p-4 shadow-lg">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-bold text-gray-900">{node.activity}</h3>
        <button
          onClick={onClose}
          className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {/* Duration Stats */}
        <div className="rounded-lg bg-gray-50 p-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Duration Analysis
          </h4>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <div>
              <p className="text-[11px] text-gray-400">Average</p>
              <p className="text-lg font-bold text-gray-900">
                {node.avgDuration}h
              </p>
            </div>
            <div>
              <p className="text-[11px] text-gray-400">Median</p>
              <p className="text-lg font-bold text-gray-900">
                {node.medianDuration}h
              </p>
            </div>
            <div>
              <p className="text-[11px] text-gray-400">Std Deviation</p>
              <p className="text-lg font-bold text-gray-900">
                {node.stdDeviation}h
              </p>
            </div>
            <div>
              <p className="text-[11px] text-gray-400">Frequency</p>
              <p className="text-lg font-bold text-gray-900">
                {node.frequency.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Bottleneck Score */}
        <div className="rounded-lg bg-gray-50 p-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Bottleneck Score
          </h4>
          <div className="mt-2 flex items-center gap-3">
            <div className="h-2 flex-1 rounded-full bg-gray-200">
              <div
                className={`h-2 rounded-full ${
                  node.bottleneckScore >= 0.7
                    ? "bg-red-500"
                    : node.bottleneckScore >= 0.4
                      ? "bg-yellow-500"
                      : "bg-green-500"
                }`}
                style={{ width: `${node.bottleneckScore * 100}%` }}
              />
            </div>
            <span className="text-sm font-bold">
              {(node.bottleneckScore * 100).toFixed(0)}%
            </span>
          </div>
        </div>

        {/* Resources */}
        <div className="rounded-lg bg-gray-50 p-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Resource Utilization
          </h4>
          <div className="mt-2 space-y-2">
            {node.resources.map((r) => (
              <div
                key={r.name}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-gray-700">{r.name}</span>
                <span className="font-medium text-gray-900">
                  {r.count.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Flags */}
        <div className="flex flex-wrap gap-2">
          {node.onCriticalPath && (
            <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-700">
              Critical Path
            </span>
          )}
          {node.redTeamAlerts > 0 && (
            <span className="rounded-full bg-orange-100 px-2.5 py-1 text-xs font-medium text-orange-700">
              {node.redTeamAlerts} Security Alert{node.redTeamAlerts > 1 ? "s" : ""}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProcessVisualizer() {
  const { processGraph, selectedNodeId, setSelectedNodeId } =
    useSentientFlowStore();
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  useEffect(() => {
    if (!processGraph) return;
    const { flowNodes, flowEdges } = buildDagreLayout(processGraph);
    setNodes(flowNodes);
    setEdges(flowEdges);
  }, [processGraph, setNodes, setEdges]);

  const selectedNode = useMemo(() => {
    if (!selectedNodeId || !processGraph) return null;
    return processGraph.nodes.find((n) => n.id === selectedNodeId) ?? null;
  }, [selectedNodeId, processGraph]);

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, [setSelectedNodeId]);

  if (!processGraph) {
    return (
      <div className="flex h-[500px] items-center justify-center text-gray-400">
        No process graph loaded.
      </div>
    );
  }

  return (
    <div className="relative h-[600px] w-full overflow-hidden rounded-lg border border-gray-200 bg-white">
      {/* Graph Stats Bar */}
      <div className="absolute left-3 top-3 z-10 flex gap-2">
        <span className="rounded-md bg-white/90 px-2.5 py-1 text-xs font-medium text-gray-600 shadow-sm backdrop-blur">
          {processGraph.casesAnalyzed.toLocaleString()} cases
        </span>
        <span className="rounded-md bg-white/90 px-2.5 py-1 text-xs font-medium text-gray-600 shadow-sm backdrop-blur">
          {processGraph.nodes.length} activities
        </span>
        <span className="rounded-md bg-white/90 px-2.5 py-1 text-xs font-medium text-gray-600 shadow-sm backdrop-blur">
          {processGraph.noiseFiltered} edges filtered
        </span>
        <span className="rounded-md bg-red-50/90 px-2.5 py-1 text-xs font-medium text-red-700 shadow-sm backdrop-blur">
          Cycle: {processGraph.totalCycleTime}h
        </span>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.3}
        maxZoom={2}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#e5e7eb" />
        <Controls
          className="!rounded-lg !border !border-gray-200 !shadow-sm"
          showInteractive={false}
        />
        <MiniMap
          nodeColor={(n) => {
            const data = n.data as unknown as { bottleneckScore: number };
            const score = data?.bottleneckScore ?? 0;
            if (score >= 0.7) return "#ef4444";
            if (score >= 0.4) return "#eab308";
            return "#22c55e";
          }}
          className="!rounded-lg !border !border-gray-200"
        />
      </ReactFlow>

      {/* Detail Sidebar */}
      {selectedNode && (
        <NodeDetailSidebar
          node={selectedNode}
          onClose={() => setSelectedNodeId(null)}
        />
      )}
    </div>
  );
}
