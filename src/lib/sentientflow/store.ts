import { create } from "zustand";
import {
  ProcessGraph,
  DashboardData,
  AIAnalysis,
  RedTeamReport,
  AppView,
  WorkspaceTab,
} from "./types";

interface SentientFlowState {
  // Navigation
  view: AppView;
  activeTab: WorkspaceTab;
  setView: (view: AppView) => void;
  setActiveTab: (tab: WorkspaceTab) => void;

  // Process data
  processGraph: ProcessGraph | null;
  dashboardData: DashboardData | null;
  aiAnalysis: AIAnalysis | null;
  redTeamReport: RedTeamReport | null;

  setProcessGraph: (graph: ProcessGraph) => void;
  setDashboardData: (data: DashboardData) => void;
  setAIAnalysis: (analysis: AIAnalysis) => void;
  setRedTeamReport: (report: RedTeamReport) => void;

  // Selection / interaction
  selectedNodeId: string | null;
  hoveredNodeId: string | null;
  setSelectedNodeId: (id: string | null) => void;
  setHoveredNodeId: (id: string | null) => void;

  // Red Team mode
  redTeamActive: boolean;
  setRedTeamActive: (active: boolean) => void;

  // Loading states
  isProcessing: boolean;
  isAnalyzing: boolean;
  isAttacking: boolean;
  setIsProcessing: (v: boolean) => void;
  setIsAnalyzing: (v: boolean) => void;
  setIsAttacking: (v: boolean) => void;

  // Accordion
  cotExpanded: boolean;
  setCotExpanded: (v: boolean) => void;

  // Upload info
  fileName: string | null;
  setFileName: (name: string | null) => void;

  // Reset
  reset: () => void;
}

const initialState = {
  view: "upload" as AppView,
  activeTab: "visualizer" as WorkspaceTab,
  processGraph: null,
  dashboardData: null,
  aiAnalysis: null,
  redTeamReport: null,
  selectedNodeId: null,
  hoveredNodeId: null,
  redTeamActive: false,
  isProcessing: false,
  isAnalyzing: false,
  isAttacking: false,
  cotExpanded: false,
  fileName: null,
};

export const useSentientFlowStore = create<SentientFlowState>((set) => ({
  ...initialState,

  setView: (view) => set({ view }),
  setActiveTab: (tab) => set({ activeTab: tab }),

  setProcessGraph: (processGraph) => set({ processGraph }),
  setDashboardData: (dashboardData) => set({ dashboardData }),
  setAIAnalysis: (aiAnalysis) => set({ aiAnalysis }),
  setRedTeamReport: (redTeamReport) => set({ redTeamReport }),

  setSelectedNodeId: (selectedNodeId) => set({ selectedNodeId }),
  setHoveredNodeId: (hoveredNodeId) => set({ hoveredNodeId }),

  setRedTeamActive: (redTeamActive) => set({ redTeamActive }),

  setIsProcessing: (isProcessing) => set({ isProcessing }),
  setIsAnalyzing: (isAnalyzing) => set({ isAnalyzing }),
  setIsAttacking: (isAttacking) => set({ isAttacking }),

  setCotExpanded: (cotExpanded) => set({ cotExpanded }),

  setFileName: (fileName) => set({ fileName }),

  reset: () => set(initialState),
}));
