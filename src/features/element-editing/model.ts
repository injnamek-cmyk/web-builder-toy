import { BuilderElement } from "@/shared/types";

// Element Editing 기능의 상태 관리
export interface ElementEditingState {
  selectedElement: BuilderElement | null;
  isEditing: boolean;
  editingMode: "style" | "content" | "properties";
}

// Element Editing 기능의 액션들
export interface ElementEditingActions {
  selectElement: (element: BuilderElement | null) => void;
  setEditing: (editing: boolean) => void;
  setEditingMode: (mode: "style" | "content" | "properties") => void;
  updateElement: (elementId: string, updates: Partial<BuilderElement>) => void;
  deleteElement: (elementId: string) => void;
  addElement: (element: BuilderElement, parentId?: string) => void;
}

// 초기 상태
export const initialElementEditingState: ElementEditingState = {
  selectedElement: null,
  isEditing: false,
  editingMode: "properties",
};
