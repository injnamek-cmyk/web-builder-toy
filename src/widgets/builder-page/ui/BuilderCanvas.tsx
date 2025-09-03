"use client";

import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  useDroppable,
  useDroppable as useDroppableElement,
  rectIntersection,
} from "@dnd-kit/core";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui";
import { BuilderElement, Template } from "@/shared/types";
import { ElementRenderer } from "@/features/element-editing";

// 드롭 존 컴포넌트
function DroppableCanvas({ children }: { children: React.ReactNode }) {
  const { isOver, setNodeRef } = useDroppable({
    id: "canvas",
  });

  return (
    <div
      ref={setNodeRef}
      className={`min-h-[500px] p-4 border-2 border-dashed rounded-lg transition-colors duration-200 ${
        isOver ? "border-blue-400 bg-blue-50/30" : "border-gray-300"
      }`}
    >
      {children}
    </div>
  );
}

interface BuilderCanvasProps {
  currentTemplate: Template | null;
  selectedElementId: string | null;
  onSelectElement: (elementId: string | null) => void;
  onSelectElementById: (element: BuilderElement) => void;
  onDeleteElement: (elementId: string) => void;
  onMoveElement: (activeId: string, overId: string | null) => void;
  onAddElement: (type: "text" | "image" | "button" | "container") => void;
}

export function BuilderCanvas({
  currentTemplate,
  selectedElementId,
  onSelectElement,
  onSelectElementById,
  onDeleteElement,
  onMoveElement,
  onAddElement,
}: BuilderCanvasProps) {
  const [activeElement, setActiveElement] = useState<BuilderElement | null>(
    null
  );

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleCanvasClick = () => {
    onSelectElement(null);
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;

    // 사이드바에서 드래그된 요소인지 확인
    if (active.data.current?.type === "sidebar-element") {
      const elementType = active.data.current.elementType;
      // 사이드바 요소의 경우 임시 요소를 생성하여 드래그 오버레이에 표시
      const tempElement: BuilderElement = {
        id: `temp-${elementType}`,
        type: elementType,
        content:
          elementType === "text"
            ? "새 텍스트"
            : elementType === "button"
            ? "새 버튼"
            : elementType === "image"
            ? "새 이미지"
            : "새 컨테이너",
        style: {},
      };
      setActiveElement(tempElement);
    } else {
      // 캔버스의 기존 요소인 경우
      const element = currentTemplate?.elements.find(
        (el) => el.id === active.id
      );
      if (element) {
        setActiveElement(element);
      }
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveElement(null);

    console.log("Drag end:", { activeId: active.id, overId: over?.id });

    // 사이드바에서 드래그된 요소가 캔버스에 드롭된 경우
    if (active.data.current?.type === "sidebar-element" && over) {
      const elementType = active.data.current.elementType;
      console.log("Adding new element from sidebar:", elementType);
      onAddElement(elementType);
      return;
    }

    // 기존 요소의 이동 처리
    if (over && active.id !== over.id) {
      console.log("Moving element:", active.id, "to position of:", over.id);
      onMoveElement(active.id as string, over.id as string);
    } else if (over && over.id === "canvas") {
      console.log("Dropped on canvas");
      // 캔버스에 드롭된 경우 - 맨 끝으로 이동
      onMoveElement(active.id as string, null);
    }
  };

  // 드롭 가능한 요소 래퍼
  function DroppableElement({
    element,
    children,
  }: {
    element: BuilderElement;
    children: React.ReactNode;
  }) {
    const { isOver, setNodeRef } = useDroppableElement({
      id: element.id,
    });

    return (
      <div
        ref={setNodeRef}
        className={`transition-colors duration-200 ${
          isOver ? "bg-blue-50/50" : ""
        }`}
      >
        {children}
      </div>
    );
  }

  const renderElement = (element: BuilderElement) => {
    const isSelected = selectedElementId === element.id;
    console.log(
      "Rendering element:",
      element.id,
      "isSelected:",
      isSelected,
      "selectedElementId:",
      selectedElementId
    );

    return (
      <DroppableElement key={element.id} element={element}>
        <ElementRenderer
          element={element}
          isSelected={isSelected}
          selectedElementId={selectedElementId}
          onSelect={onSelectElementById}
          onDelete={onDeleteElement}
        />
      </DroppableElement>
    );
  };

  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <Card className="min-h-[600px]">
          <CardHeader>
            <CardTitle>캔버스</CardTitle>
          </CardHeader>
          <CardContent>
            <DndContext
              sensors={sensors}
              collisionDetection={rectIntersection}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
            >
              <DroppableCanvas>
                <div onClick={handleCanvasClick}>
                  {currentTemplate?.elements.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-gray-500">
                      <div className="text-center">
                        <p className="text-lg mb-2">빈 캔버스</p>
                        <p className="text-sm">
                          왼쪽 사이드바에서 요소를 드래그해서 추가해보세요
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2 items-start">
                      {currentTemplate?.elements.map(renderElement)}
                    </div>
                  )}
                </div>
              </DroppableCanvas>

              <DragOverlay>
                {activeElement ? (
                  <div className="opacity-80 transform rotate-2 shadow-2xl border-2 border-blue-400 rounded-md">
                    <ElementRenderer
                      element={activeElement}
                      isSelected={false}
                      selectedElementId={null}
                      onSelect={() => {}}
                      onDelete={() => {}}
                    />
                  </div>
                ) : null}
              </DragOverlay>
            </DndContext>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
