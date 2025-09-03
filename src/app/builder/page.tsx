"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { useBuilder } from "@/hooks/useBuilder";
import { BuilderElement, Template } from "@/types/builder";
import { PropertyPanel } from "@/components/builder/PropertyPanel";
import { useEffect } from "react";

export default function BuilderPage() {
  const router = useRouter();
  const {
    state,
    addElement,
    updateElement,
    deleteElement,
    selectElement,
    saveTemplate,
    undo,
    redo,
    setCurrentTemplate,
  } = useBuilder();

  // 페이지 로드 시 로컬 스토리지에서 템플릿 로드
  useEffect(() => {
    const savedTemplate = localStorage.getItem("current-template");
    if (savedTemplate && !state.currentTemplate) {
      try {
        const template: Template = JSON.parse(savedTemplate);
        setCurrentTemplate(template);
        // 로컬 스토리지에서 제거 (일회성 로드)
        localStorage.removeItem("current-template");
      } catch (error) {
        console.error("템플릿 로드 실패:", error);
      }
    }
  }, [state.currentTemplate, setCurrentTemplate]);

  // 요소 ID로 요소 찾기
  const findElementById = (
    elements: BuilderElement[],
    id: string
  ): BuilderElement | null => {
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
  };

  // 새 요소 추가
  const handleAddElement = (
    type: "text" | "image" | "button" | "container"
  ) => {
    const newElement: BuilderElement = {
      id: `element-${Date.now()}`,
      type,
      style: {
        width: "100%",
        padding: "20px",
        margin: "10px 0",
      },
      ...(type === "text" && { content: "새 텍스트", tag: "p" }),
      ...(type === "image" && { src: "/placeholder.jpg", alt: "이미지" }),
      ...(type === "button" && { content: "새 버튼" }),
      ...(type === "container" && { children: [] }),
    } as BuilderElement;

    addElement(newElement);
  };

  // 요소 렌더링
  const renderElement = (element: BuilderElement) => {
    const isSelected = state.selectedElementId === element.id;

    const baseStyle = {
      ...element.style,
      border: isSelected ? "2px solid #3b82f6" : "1px solid transparent",
      cursor: "pointer",
      position: "relative" as const,
    };

    const handleClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      selectElement(element.id);
    };

    const handleDelete = (e: React.MouseEvent) => {
      e.stopPropagation();
      deleteElement(element.id);
    };

    switch (element.type) {
      case "text":
        const TextTag = element.tag || "p";
        return (
          <div key={element.id} style={baseStyle} onClick={handleClick}>
            {isSelected && (
              <Button
                size="sm"
                variant="destructive"
                className="absolute -top-2 -right-2 z-10"
                onClick={handleDelete}
              >
                ×
              </Button>
            )}
            <TextTag>{element.content}</TextTag>
          </div>
        );

      case "image":
        return (
          <div key={element.id} style={baseStyle} onClick={handleClick}>
            {isSelected && (
              <Button
                size="sm"
                variant="destructive"
                className="absolute -top-2 -right-2 z-10"
                onClick={handleDelete}
              >
                ×
              </Button>
            )}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={element.src}
              alt={element.alt}
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        );

      case "button":
        return (
          <div key={element.id} style={baseStyle} onClick={handleClick}>
            {isSelected && (
              <Button
                size="sm"
                variant="destructive"
                className="absolute -top-2 -right-2 z-10"
                onClick={handleDelete}
              >
                ×
              </Button>
            )}
            <button style={element.style}>{element.content}</button>
          </div>
        );

      case "container":
        return (
          <div key={element.id} style={baseStyle} onClick={handleClick}>
            {isSelected && (
              <Button
                size="sm"
                variant="destructive"
                className="absolute -top-2 -right-2 z-10"
                onClick={handleDelete}
              >
                ×
              </Button>
            )}
            {element.children?.map(renderElement)}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => router.push("/")}
                className="text-gray-600 hover:text-gray-900"
              >
                ← 홈으로
              </Button>
              <h1 className="text-xl font-semibold text-gray-900">웹 빌더</h1>
              <span className="text-sm text-gray-500">
                {state.currentTemplate?.name || "새 프로젝트"}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={undo}
                disabled={state.history.past.length === 0}
              >
                실행 취소
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={redo}
                disabled={state.history.future.length === 0}
              >
                다시 실행
              </Button>
              <Button
                onClick={() =>
                  state.currentTemplate && saveTemplate(state.currentTemplate)
                }
                disabled={!state.currentTemplate}
                className="bg-blue-600 hover:bg-blue-700"
              >
                저장
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-64px)]">
        {/* 사이드바 */}
        <div className="w-80 bg-white border-r border-gray-200 p-4 overflow-y-auto">
          <div className="space-y-4">
            {/* 요소 추가 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">요소 추가</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => handleAddElement("text")}
                >
                  📝 텍스트
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => handleAddElement("image")}
                >
                  🖼️ 이미지
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => handleAddElement("button")}
                >
                  🔘 버튼
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => handleAddElement("container")}
                >
                  📦 컨테이너
                </Button>
              </CardContent>
            </Card>

            {/* 속성 편집 */}
            <PropertyPanel
              selectedElement={
                state.selectedElementId && state.currentTemplate
                  ? findElementById(
                      state.currentTemplate.elements,
                      state.selectedElementId
                    )
                  : null
              }
              onUpdateElement={updateElement}
            />
          </div>
        </div>

        {/* 메인 캔버스 */}
        <div className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            <Card className="min-h-[600px]">
              <CardHeader>
                <CardTitle>캔버스</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className="min-h-[500px] p-4 border-2 border-dashed border-gray-300 rounded-lg"
                  onClick={() => selectElement(null)}
                >
                  {state.currentTemplate?.elements.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-gray-500">
                      <div className="text-center">
                        <p className="text-lg mb-2">빈 캔버스</p>
                        <p className="text-sm">
                          왼쪽 사이드바에서 요소를 추가해보세요
                        </p>
                      </div>
                    </div>
                  ) : (
                    state.currentTemplate?.elements.map(renderElement)
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
