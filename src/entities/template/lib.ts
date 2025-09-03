import { Template } from "@/shared/types";

// Template 엔티티의 비즈니스 로직 함수들

/**
 * 로컬 스토리지에서 템플릿을 저장하는 함수
 */
export function saveTemplateToStorage(template: Template): void {
  try {
    const STORAGE_KEY = "web-builder-templates";
    const savedTemplates = getTemplatesFromStorage();
    const existingIndex = savedTemplates.findIndex((t) => t.id === template.id);

    if (existingIndex >= 0) {
      savedTemplates[existingIndex] = template;
    } else {
      savedTemplates.push(template);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedTemplates));
  } catch (error) {
    console.error("템플릿 저장 실패:", error);
  }
}

/**
 * 로컬 스토리지에서 템플릿 목록을 가져오는 함수
 */
export function getTemplatesFromStorage(): Template[] {
  try {
    const STORAGE_KEY = "web-builder-templates";
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("저장된 템플릿 로드 실패:", error);
    return [];
  }
}

/**
 * ID로 템플릿을 찾는 함수
 */
export function findTemplateById(
  templates: Template[],
  id: string
): Template | undefined {
  return templates.find((template) => template.id === id);
}

/**
 * 새 템플릿을 생성하는 함수
 */
export function createNewTemplate(
  name: string,
  description: string = ""
): Template {
  return {
    id: `template-${Date.now()}`,
    name,
    description,
    elements: [],
    metadata: {
      createdAt: new Date(),
      updatedAt: new Date(),
      version: "1.0.0",
    },
  };
}
