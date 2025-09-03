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
import {
  GridLayoutState,
  gridSettingsToCSS,
  gridPositionToCSS,
  snapToGrid,
} from "@/features/layout-controls";

// 드롭 존 컴포넌트
function DroppableCanvas({ children }: { children: React.ReactNode }) {
  const { isOver, setNodeRef } = useDroppable({
    id: "canvas",
  });

  return (
    <div
      id="canvas"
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
  gridLayout: GridLayoutState;
  onGridLayoutChange: (gridLayout: GridLayoutState) => void;
}

export function BuilderCanvas({
  currentTemplate,
  selectedElementId,
  onSelectElement,
  onSelectElementById,
  onDeleteElement,
  onMoveElement,
  onAddElement,
  gridLayout,
  onGridLayoutChange,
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

    // 기존 요소의 이동 처리 - 그리드 스냅 적용
    if (over && over.id === "canvas") {
      console.log("Dropped on canvas - applying grid snap");
      // 캔버스에 드롭된 경우 그리드 위치 계산
      const canvasElement = document.getElementById("canvas");
      if (canvasElement) {
        const rect = canvasElement.getBoundingClientRect();

        // 마우스 위치를 직접 사용 (더 정확함)
        const activatorEvent = event.activatorEvent as MouseEvent | undefined;
        if (activatorEvent) {
          const x = activatorEvent.clientX - rect.left;
          const y = activatorEvent.clientY - rect.top;

          // 그리드에 스냅
          const gridPosition = snapToGrid(
            x,
            y,
            gridLayout.settings,
            rect.width,
            rect.height
          );

          // 요소를 그리드에 추가/이동
          onGridLayoutChange({
            ...gridLayout,
            elements: [
              ...gridLayout.elements.filter((el) => el.elementId !== active.id),
              {
                elementId: active.id as string,
                ...gridPosition,
              },
            ],
          });
        }
      }
    } else if (over && active.id !== over.id) {
      console.log("Moving element:", active.id, "to position of:", over.id);
      onMoveElement(active.id as string, over.id as string);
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
                    <div
                      className="relative min-h-[600px]"
                      style={{
                        // 그리드는 항상 적용되지만, 가이드라인만 조건부로 표시
                        ...gridSettingsToCSS(gridLayout.settings),
                        backgroundImage: gridLayout.isGridVisible
                          ? `linear-gradient(to right, rgba(239, 68, 68, 0.3) 1px, transparent 1px),
                             linear-gradient(to bottom, rgba(239, 68, 68, 0.3) 1px, transparent 1px)`
                          : undefined,
                        backgroundSize: gridLayout.isGridVisible
                          ? `calc(${100 / gridLayout.settings.columns}% + ${gridLayout.settings.gap}px) calc(${100 / gridLayout.settings.rows}% + ${gridLayout.settings.gap}px)`
                          : undefined,
                        backgroundColor: gridLayout.isGridVisible
                          ? "rgba(239, 68, 68, 0.05)"
                          : undefined,
                      }}
                    >
                      {currentTemplate?.elements.map((element) => {
                        const gridElement = gridLayout.elements.find(
                          (el) => el.elementId === element.id
                        );

                        // 요소의 그리드 스팬 정보 가져오기
                        const elementGridSpan = element.gridSpan || {
                          columnSpan: 1,
                          rowSpan: 1,
                        };

                        // 그리드 위치와 스팬 정보 결합
                        const gridPosition = gridElement
                          ? {
                              ...gridElement,
                              columnSpan: elementGridSpan.columnSpan,
                              rowSpan: elementGridSpan.rowSpan,
                            }
                          : {
                              column: 0,
                              row: 0,
                              columnSpan: elementGridSpan.columnSpan,
                              rowSpan: elementGridSpan.rowSpan,
                            };

                        // 그리드 위치가 있으면 그리드 스타일 적용, 없으면 수동 스타일 적용
                        const elementStyle = gridElement
                          ? gridPositionToCSS(gridPosition)
                          : {
                              ...element.style,
                              // 수동 크기 설정 시에도 그리드 스냅을 위한 최소 크기 보장
                              minWidth: element.style.width || "100px",
                              minHeight: element.style.height || "50px",
                            };

                        return (
                          <div
                            key={element.id}
                            style={elementStyle}
                          >
                            {renderElement(element)}
                          </div>
                        );
                      })}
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
