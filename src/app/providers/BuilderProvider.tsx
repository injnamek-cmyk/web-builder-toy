"use client";

import { createContext, useContext, ReactNode } from "react";
import { Template, BuilderElement } from "@/shared/types";

// Builder Context 타입 정의
interface BuilderContextType {
  // 상태
  currentTemplate: Template | null;
  selectedElementId: string | null;

  // 액션
  setCurrentTemplate: (template: Template | null) => void;
  selectElement: (elementId: string | null) => void;
  addElement: (element: BuilderElement) => void;
  updateElement: (elementId: string, updates: Partial<BuilderElement>) => void;
  deleteElement: (elementId: string) => void;
  saveTemplate: (template: Template) => void;
}

// Context 생성
const BuilderContext = createContext<BuilderContextType | undefined>(undefined);

// Provider Props 타입
interface BuilderProviderProps {
  children: ReactNode;
  value: BuilderContextType;
}

// Provider 컴포넌트
export function BuilderProvider({ children, value }: BuilderProviderProps) {
  return (
    <BuilderContext.Provider value={value}>{children}</BuilderContext.Provider>
  );
}

// Hook for using Builder Context
export function useBuilderContext() {
  const context = useContext(BuilderContext);
  if (context === undefined) {
    throw new Error("useBuilderContext must be used within a BuilderProvider");
  }
  return context;
}
