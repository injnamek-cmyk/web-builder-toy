"use client";

import { useState, useCallback } from "react";
import { BuilderState, Template, BuilderElement } from "@/types/builder";

// 로컬 스토리지 키
const STORAGE_KEY = "web-builder-templates";

export function useBuilder() {
  const [state, setState] = useState<BuilderState>({
    currentTemplate: null,
    selectedElementId: null,
    isEditing: false,
    history: {
      past: [],
      present: null,
      future: [],
    },
  });

  // 템플릿 저장
  const saveTemplate = useCallback((template: Template) => {
    try {
      const savedTemplates = getSavedTemplates();
      const existingIndex = savedTemplates.findIndex(
        (t) => t.id === template.id
      );

      if (existingIndex >= 0) {
        savedTemplates[existingIndex] = template;
      } else {
        savedTemplates.push(template);
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedTemplates));
      setState((prev) => ({
        ...prev,
        currentTemplate: template,
        history: {
          past: [...prev.history.past, prev.history.present].filter(
            (t): t is Template => t !== null
          ),
          present: template,
          future: [],
        },
      }));
    } catch (error) {
      console.error("템플릿 저장 실패:", error);
    }
  }, []);

  // 템플릿 로드
  const loadTemplate = useCallback((templateId: string) => {
    try {
      const savedTemplates = getSavedTemplates();
      const template = savedTemplates.find((t) => t.id === templateId);

      if (template) {
        setState((prev) => ({
          ...prev,
          currentTemplate: template,
          history: {
            past: [...prev.history.past, prev.history.present].filter(
              (t): t is Template => t !== null
            ),
            present: template,
            future: [],
          },
        }));
        return template;
      }
    } catch (error) {
      console.error("템플릿 로드 실패:", error);
    }
    return null;
  }, []);

  // 새 템플릿 생성
  const createNewTemplate = useCallback(
    (name: string, description: string = "") => {
      const newTemplate: Template = {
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

      setState((prev) => ({
        ...prev,
        currentTemplate: newTemplate,
        history: {
          past: [...prev.history.past, prev.history.present].filter(
            (t): t is Template => t !== null
          ),
          present: newTemplate,
          future: [],
        },
      }));

      return newTemplate;
    },
    []
  );

  // 요소 추가
  const addElement = useCallback(
    (element: BuilderElement, parentId?: string) => {
      if (!state.currentTemplate) return;

      const updatedTemplate = { ...state.currentTemplate };

      if (parentId) {
        // 부모 요소에 자식 추가
        const addToParent = (elements: BuilderElement[]): BuilderElement[] => {
          return elements.map((el) => {
            if (el.id === parentId && el.type === "container") {
              return {
                ...el,
                children: [...(el.children || []), element],
              } as ContainerElement;
            }
            if (el.children) {
              return {
                ...el,
                children: addToParent(el.children),
              };
            }
            return el;
          });
        };
        updatedTemplate.elements = addToParent(updatedTemplate.elements);
      } else {
        // 루트 레벨에 요소 추가
        updatedTemplate.elements = [...updatedTemplate.elements, element];
      }

      updatedTemplate.metadata.updatedAt = new Date();
      setState((prev) => ({
        ...prev,
        currentTemplate: updatedTemplate,
        history: {
          past: [...prev.history.past, prev.history.present].filter(
            (t): t is Template => t !== null
          ),
          present: updatedTemplate,
          future: [],
        },
      }));
    },
    [state.currentTemplate]
  );

  // 요소 업데이트
  const updateElement = useCallback(
    (elementId: string, updates: Partial<BuilderElement>) => {
      if (!state.currentTemplate) return;

      const updatedTemplate = { ...state.currentTemplate };

      const updateElementRecursive = (
        elements: BuilderElement[]
      ): BuilderElement[] => {
        return elements.map((el) => {
          if (el.id === elementId) {
            return { ...el, ...updates } as BuilderElement;
          }
          if (el.children) {
            return {
              ...el,
              children: updateElementRecursive(el.children),
            };
          }
          return el;
        });
      };

      updatedTemplate.elements = updateElementRecursive(
        updatedTemplate.elements
      );
      updatedTemplate.metadata.updatedAt = new Date();

      setState((prev) => ({
        ...prev,
        currentTemplate: updatedTemplate,
        history: {
          past: [...prev.history.past, prev.history.present].filter(
            (t): t is Template => t !== null
          ),
          present: updatedTemplate,
          future: [],
        },
      }));
    },
    [state.currentTemplate]
  );

  // 요소 삭제
  const deleteElement = useCallback(
    (elementId: string) => {
      if (!state.currentTemplate) return;

      const updatedTemplate = { ...state.currentTemplate };

      const deleteElementRecursive = (
        elements: BuilderElement[]
      ): BuilderElement[] => {
        return elements.filter((el) => {
          if (el.id === elementId) {
            return false;
          }
          if (el.children) {
            return {
              ...el,
              children: deleteElementRecursive(el.children),
            };
          }
          return true;
        });
      };

      updatedTemplate.elements = deleteElementRecursive(
        updatedTemplate.elements
      );
      updatedTemplate.metadata.updatedAt = new Date();

      setState((prev) => ({
        ...prev,
        currentTemplate: updatedTemplate,
        selectedElementId:
          prev.selectedElementId === elementId ? null : prev.selectedElementId,
      }));
    },
    [state.currentTemplate]
  );

  // 요소 선택
  const selectElement = useCallback((elementId: string | null) => {
    setState((prev) => ({
      ...prev,
      selectedElementId: elementId,
    }));
  }, []);

  // 편집 모드 토글
  const toggleEditing = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isEditing: !prev.isEditing,
    }));
  }, []);

  // 실행 취소
  const undo = useCallback(() => {
    if (state.history.past.length === 0) return;

    const previous = state.history.past[state.history.past.length - 1];
    const newPast = state.history.past.slice(0, -1);

    setState((prev) => ({
      ...prev,
      currentTemplate: previous,
      history: {
        past: newPast,
        present: previous,
        future: [prev.history.present, ...prev.history.future].filter(
          (t): t is Template => t !== null
        ),
      },
    }));
  }, [state.history]);

  // 다시 실행
  const redo = useCallback(() => {
    if (state.history.future.length === 0) return;

    const next = state.history.future[0];
    const newFuture = state.history.future.slice(1);

    setState((prev) => ({
      ...prev,
      currentTemplate: next,
      history: {
        past: [...prev.history.past, prev.history.present].filter(
          (t): t is Template => t !== null
        ),
        present: next,
        future: newFuture,
      },
    }));
  }, [state.history]);

  // 현재 템플릿 설정
  const setCurrentTemplate = useCallback((template: Template) => {
    setState((prev) => ({
      ...prev,
      currentTemplate: template,
      history: {
        past: [...prev.history.past, prev.history.present].filter(
          (t): t is Template => t !== null
        ),
        present: template,
        future: [],
      },
    }));
  }, []);

  return {
    state,
    saveTemplate,
    loadTemplate,
    createNewTemplate,
    addElement,
    updateElement,
    deleteElement,
    selectElement,
    toggleEditing,
    undo,
    redo,
    setCurrentTemplate,
  };
}

// 저장된 템플릿 목록 가져오기
export function getSavedTemplates(): Template[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("저장된 템플릿 로드 실패:", error);
    return [];
  }
}

// ContainerElement 타입 import 추가
import { ContainerElement } from "@/types/builder";
