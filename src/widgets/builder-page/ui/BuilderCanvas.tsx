"use client";

import React from "react";
import { ReactSortable } from "react-sortablejs";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui";
import { BuilderElement, Template } from "@/shared/types";
import { ElementRenderer } from "@/features/element-editing";
import {
  GridLayoutState,
  gridSettingsToCSS,
  gridPositionToCSS,
} from "@/features/layout-controls";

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
  gridLayout,
  onGridLayoutChange,
}: BuilderCanvasProps) {
  const handleCanvasClick = () => {
    onSelectElement(null);
  };



  // 요소 목록을 그리드 위치에 따라 정렬
  const sortedElements = currentTemplate?.elements || [];

  const renderElement = (element: BuilderElement) => {
    const gridElement = gridLayout.elements.find(
      (el) => el.elementId === element.id
    );

    // 그리드 위치가 있으면 그리드 스타일 적용, 없으면 기본 스타일
    const elementStyle = gridElement
      ? gridPositionToCSS({
          column: gridElement.column,
          row: gridElement.row,
          columnSpan: element.gridSpan?.columnSpan || 1,
          rowSpan: element.gridSpan?.rowSpan || 1,
        })
      : {};

    return (
      <div
        key={element.id}
        style={elementStyle}
      >
        <ElementRenderer
          element={element}
          selectedElementId={selectedElementId}
          onSelect={onSelectElementById}
          onDelete={onDeleteElement}
        />
      </div>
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
            <div
              className="min-h-[500px] p-4 border-2 border-dashed rounded-lg transition-colors duration-200 border-gray-300"
              onClick={handleCanvasClick}
            >
              {sortedElements.length === 0 ? (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <p className="text-lg mb-2">빈 캔버스</p>
                    <p className="text-sm">
                      왼쪽 사이드바에서 요소를 클릭해서 추가해보세요
                    </p>
                  </div>
                </div>
              ) : (
                <ReactSortable
                  list={sortedElements}
                  setList={(newList) => {
                    console.log("Elements reordered:", newList);

                    // 요소 순서가 변경되었을 때 그리드 위치 업데이트
                    const updatedGridElements = newList.map(
                      (element, index) => {
                        const existingGrid = gridLayout.elements.find(
                          (el) => el.elementId === element.id
                        );

                        if (existingGrid) {
                          return existingGrid;
                        }

                        // 새로운 요소는 순서에 따라 그리드 위치 할당
                        const row = Math.floor(
                          index / gridLayout.settings.columns
                        );
                        const column = index % gridLayout.settings.columns;

                        return {
                          elementId: element.id,
                          column,
                          row,
                          columnSpan: element.gridSpan?.columnSpan || 1,
                          rowSpan: element.gridSpan?.rowSpan || 1,
                        };
                      }
                    );

                    onGridLayoutChange({
                      ...gridLayout,
                      elements: updatedGridElements,
                    });
                  }}
                  style={{
                    // 그리드는 항상 적용되지만, 가이드라인만 조건부로 표시
                    ...gridSettingsToCSS(gridLayout.settings),
                    backgroundImage: gridLayout.isGridVisible
                      ? `linear-gradient(to right, rgba(239, 68, 68, 0.3) 1px, transparent 1px),
                         linear-gradient(to bottom, rgba(239, 68, 68, 0.3) 1px, transparent 1px)`
                      : undefined,
                    backgroundSize: gridLayout.isGridVisible
                      ? `calc(${100 / gridLayout.settings.columns}% + ${
                          gridLayout.settings.gap
                        }px) calc(${100 / gridLayout.settings.rows}% + ${
                          gridLayout.settings.gap
                        }px)`
                      : undefined,
                    backgroundColor: gridLayout.isGridVisible
                      ? "rgba(239, 68, 68, 0.05)"
                      : undefined,
                  }}
                  className="relative min-h-[600px]"
                  animation={200}
                  ghostClass="opacity-50"
                  chosenClass="ring-2 ring-blue-500"
                  dragClass="transform rotate-2 shadow-2xl"
                >
                  {sortedElements.map(renderElement)}
                </ReactSortable>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
