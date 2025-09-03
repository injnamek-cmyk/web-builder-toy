import { BuilderElement, Template } from "@/shared/types";

// Builder 엔티티의 비즈니스 로직 함수들

/**
 * 요소 ID로 요소를 찾는 함수
 */
export function findElementById(
  elements: BuilderElement[],
  id: string
): BuilderElement | null {
  for (const element of elements) {
    if (element.id === id) {
      return element;
    }
    if (element.children) {
      const found = findElementById(element.children, id);
      if (found) return found;
    }
  }
  return null;
}

/**
 * 요소를 재귀적으로 업데이트하는 함수
 */
export function updateElementRecursive(
  elements: BuilderElement[],
  elementId: string,
  updates: Partial<BuilderElement>
): BuilderElement[] {
  return elements.map((el) => {
    if (el.id === elementId) {
      return { ...el, ...updates } as BuilderElement;
    }
    if (el.children) {
      return {
        ...el,
        children: updateElementRecursive(el.children, elementId, updates),
      };
    }
    return el;
  });
}

/**
 * 요소를 재귀적으로 삭제하는 함수
 */
export function deleteElementRecursive(
  elements: BuilderElement[],
  elementId: string
): BuilderElement[] {
  return elements.filter((el) => {
    if (el.id === elementId) {
      return false;
    }
    if (el.children) {
      return {
        ...el,
        children: deleteElementRecursive(el.children, elementId),
      };
    }
    return true;
  });
}

/**
 * 새 요소를 생성하는 함수
 */
export function createNewElement(
  type: "text" | "image" | "button" | "container"
): BuilderElement {
  const baseElement = {
    id: `element-${Date.now()}`,
    type,
    style: {
      width: "100%",
      padding: "20px",
      margin: "10px 0",
    },
    gridSpan: {
      columnSpan: 1,
      rowSpan: 1,
    },
  };

  switch (type) {
    case "text":
      return {
        ...baseElement,
        type: "text",
        content: "새 텍스트",
        tag: "p",
      } as BuilderElement;
    case "image":
      return {
        ...baseElement,
        type: "image",
        src: "/placeholder.jpg",
        alt: "이미지",
      } as BuilderElement;
    case "button":
      return {
        ...baseElement,
        type: "button",
        content: "새 버튼",
      } as BuilderElement;
    case "container":
      return {
        ...baseElement,
        type: "container",
        children: [],
      } as BuilderElement;
    default:
      throw new Error(`Unknown element type: ${type}`);
  }
}

/**
 * 템플릿을 복사하여 새 프로젝트를 생성하는 함수
 */
export function createProjectFromTemplate(template: Template): Template {
  return {
    ...template,
    id: `project-${Date.now()}`,
    name: `${template.name} - 새 프로젝트`,
    elements: [...template.elements], // 요소들 복사
    metadata: {
      ...template.metadata,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  };
}

/**
 * 템플릿 메타데이터를 업데이트하는 함수
 */
export function updateTemplateMetadata(template: Template): Template {
  return {
    ...template,
    metadata: {
      ...template.metadata,
      updatedAt: new Date(),
    },
  };
}
