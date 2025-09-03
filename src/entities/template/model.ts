import { Template } from "@/shared/types";

// Template 엔티티의 상태 관리
export interface TemplateEntity {
  templates: Template[];
  currentTemplate: Template | null;
  actions: {
    setTemplates: (templates: Template[]) => void;
    setCurrentTemplate: (template: Template | null) => void;
    addTemplate: (template: Template) => void;
    updateTemplate: (template: Template) => void;
    deleteTemplate: (templateId: string) => void;
  };
}

// Template 엔티티의 초기 상태
export const initialTemplateState = {
  templates: [],
  currentTemplate: null,
};
