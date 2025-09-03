import { BuilderState, Template, BuilderElement } from "@/shared/types";

// Builder 엔티티의 상태 관리
export interface BuilderEntity {
  state: BuilderState;
  actions: {
    setCurrentTemplate: (template: Template) => void;
    selectElement: (elementId: string | null) => void;
    toggleEditing: () => void;
    updateHistory: (template: Template) => void;
  };
}

// Builder 엔티티의 초기 상태
export const initialBuilderState: BuilderState = {
  currentTemplate: null,
  selectedElementId: null,
  isEditing: false,
  history: {
    past: [],
    present: null,
    future: [],
  },
};
