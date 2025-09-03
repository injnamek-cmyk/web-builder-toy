import { Template } from "@/shared/types";
import { createProjectFromTemplate } from "@/entities/builder";

// Template Selection 기능의 비즈니스 로직

/**
 * 템플릿 선택을 처리하는 함수
 */
export function handleTemplateSelection(
  template: Template | null,
  onSelect: (template: Template | null) => void
): void {
  onSelect(template);
}

/**
 * 선택된 템플릿으로 프로젝트를 시작하는 함수
 */
export function startProjectWithTemplate(
  selectedTemplate: Template | null,
  createNewTemplate: (name: string, description: string) => Template
): Template {
  if (selectedTemplate) {
    // 선택된 템플릿으로 새 프로젝트 시작
    return createProjectFromTemplate(selectedTemplate);
  } else {
    // 빈 템플릿으로 시작
    return createNewTemplate("새 프로젝트", "빈 템플릿으로 시작합니다");
  }
}

/**
 * 템플릿을 로컬 스토리지에 저장하고 빌더로 이동하는 함수
 */
export function saveTemplateAndNavigate(
  template: Template,
  navigate: (path: string) => void
): void {
  // 로컬 스토리지에 저장
  localStorage.setItem("current-template", JSON.stringify(template));
  // 빌더 페이지로 이동
  navigate("/builder");
}

/**
 * 템플릿 선택 유효성 검사
 */
export function validateTemplateSelection(
  selectedTemplate: Template | null
): boolean {
  return selectedTemplate !== null;
}
