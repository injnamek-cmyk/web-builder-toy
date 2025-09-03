import { Template } from "@/shared/types";

// Template Selection 기능의 상태 관리
export interface TemplateSelectionState {
  selectedTemplate: Template | null;
  availableTemplates: Template[];
  isLoading: boolean;
}

// Template Selection 기능의 액션들
export interface TemplateSelectionActions {
  selectTemplate: (template: Template | null) => void;
  setAvailableTemplates: (templates: Template[]) => void;
  setLoading: (loading: boolean) => void;
  clearSelection: () => void;
}

// 초기 상태
export const initialTemplateSelectionState: TemplateSelectionState = {
  selectedTemplate: null,
  availableTemplates: [],
  isLoading: false,
};
