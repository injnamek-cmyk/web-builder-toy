import { BuilderElement } from "@/shared/types";
import {
  createNewElement,
  updateElementRecursive,
  deleteElementRecursive,
} from "@/entities/builder";

// Element Editing 기능의 비즈니스 로직

/**
 * 요소 추가를 처리하는 함수
 */
export function handleAddElement(
  type: "text" | "image" | "button" | "container",
  onAdd: (element: BuilderElement, parentId?: string) => void,
  parentId?: string
): void {
  const newElement = createNewElement(type);
  onAdd(newElement, parentId);
}

/**
 * 요소 업데이트를 처리하는 함수
 */
export function handleUpdateElement(
  elementId: string,
  updates: Partial<BuilderElement>,
  onUpdate: (elementId: string, updates: Partial<BuilderElement>) => void
): void {
  onUpdate(elementId, updates);
}

/**
 * 요소 삭제를 처리하는 함수
 */
export function handleDeleteElement(
  elementId: string,
  onDelete: (elementId: string) => void
): void {
  onDelete(elementId);
}

/**
 * 요소 선택을 처리하는 함수
 */
export function handleSelectElement(
  element: BuilderElement | null,
  onSelect: (element: BuilderElement | null) => void
): void {
  onSelect(element);
}

/**
 * 요소 스타일 업데이트를 처리하는 함수
 */
export function handleStyleUpdate(
  elementId: string,
  styleUpdates: Partial<BuilderElement["style"]>,
  onUpdate: (elementId: string, updates: Partial<BuilderElement>) => void
): void {
  onUpdate(elementId, { style: styleUpdates });
}

/**
 * 요소 콘텐츠 업데이트를 처리하는 함수
 */
export function handleContentUpdate(
  elementId: string,
  content: string,
  onUpdate: (elementId: string, updates: Partial<BuilderElement>) => void
): void {
  onUpdate(elementId, { content });
}
