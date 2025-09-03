import { Template } from "@/shared/types";

// History 기능의 상태 관리
export interface HistoryState {
  past: Template[];
  present: Template | null;
  future: Template[];
  maxHistorySize: number;
}

// History 기능의 액션들
export interface HistoryActions {
  push: (template: Template) => void;
  undo: () => void;
  redo: () => void;
  clear: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
}

// 초기 상태
export const initialHistoryState: HistoryState = {
  past: [],
  present: null,
  future: [],
  maxHistorySize: 50, // 최대 히스토리 크기
};
