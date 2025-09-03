"use client";

import { useEffect, useState } from "react";
import { Template, BuilderElement } from "@/shared/types";
import {
  BuilderHeader,
  ElementSidebar,
  BuilderCanvas,
} from "@/widgets/builder-page";
import { PropertyPanel } from "@/features/element-editing";
import {
  GridLayoutState,
  createInitialGridState,
  GridPosition,
} from "@/features/layout-controls";
import {
  findElementById,
  createNewElement,
  updateElementRecursive,
  deleteElementRecursive,
  updateTemplateMetadata,
} from "@/entities/builder";
import { saveTemplateToStorage } from "@/entities/template";
import {
  pushToHistory,
  handleUndo,
  handleRedo,
  canUndo,
  canRedo,
} from "@/features/history";

export function BuilderPage() {
  const [currentTemplate, setCurrentTemplate] = useState<Template | null>(null);
  const [selectedElementId, setSelectedElementId] = useState<string | null>(
    null
  );
  const [history, setHistory] = useState({
    past: [] as Template[],
    present: null as Template | null,
    future: [] as Template[],
    maxHistorySize: 50,
  });
  const [gridLayout, setGridLayout] = useState<GridLayoutState>(
    createInitialGridState()
  );

  // 다음 사용 가능한 그리드 위치 찾기
  const findNextAvailableGridPosition = (
    currentGridLayout: GridLayoutState
  ): GridPosition => {
    const { columns, rows } = currentGridLayout.settings;
    const occupiedPositions = new Set<string>();

    // 현재 사용 중인 위치들을 Set에 추가
    currentGridLayout.elements.forEach((element) => {
      for (let row = element.row; row < element.row + element.rowSpan; row++) {
        for (
          let col = element.column;
          col < element.column + element.columnSpan;
          col++
        ) {
          occupiedPositions.add(`${col},${row}`);
        }
      }
    });

    // 사용 가능한 첫 번째 위치 찾기
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        if (!occupiedPositions.has(`${col},${row}`)) {
          return { column: col, row, columnSpan: 1, rowSpan: 1 };
        }
      }
    }

    // 모든 위치가 사용 중이면 첫 번째 위치 반환
    return { column: 0, row: 0, columnSpan: 1, rowSpan: 1 };
  };

  // 페이지 로드 시 로컬 스토리지에서 템플릿 로드
  useEffect(() => {
    const savedTemplate = localStorage.getItem("current-template");
    if (savedTemplate && !currentTemplate) {
      try {
        const template: Template = JSON.parse(savedTemplate);
        setCurrentTemplate(template);
        setHistory((prev) => pushToHistory(prev, template));

        // 템플릿의 모든 요소를 그리드에 추가 (기본 위치)
        const initialGridElements = template.elements.map((element, index) => ({
          elementId: element.id,
          column: index % gridLayout.settings.columns,
          row: Math.floor(index / gridLayout.settings.columns),
          columnSpan: element.gridSpan?.columnSpan || 1,
          rowSpan: element.gridSpan?.rowSpan || 1,
        }));

        setGridLayout((prev) => ({
          ...prev,
          elements: initialGridElements,
        }));

        // 로컬 스토리지에서 제거 (일회성 로드)
        localStorage.removeItem("current-template");
      } catch (error) {
        console.error("템플릿 로드 실패:", error);
      }
    }
  }, [currentTemplate, gridLayout.settings.columns]);

  // 요소 추가
  const handleAddElementToTemplate = (
    type: "text" | "image" | "button" | "container"
  ) => {
    if (!currentTemplate) return;

    const newElement = createNewElement(type);
    const updatedTemplate = {
      ...currentTemplate,
      elements: [...currentTemplate.elements, newElement],
      metadata: updateTemplateMetadata(currentTemplate).metadata,
    };

    // 새 요소를 그리드에 추가 (다음 사용 가능한 위치에)
    const nextAvailablePosition = findNextAvailableGridPosition(gridLayout);
    setGridLayout((prev) => ({
      ...prev,
      elements: [
        ...prev.elements,
        {
          elementId: newElement.id,
          ...nextAvailablePosition,
          columnSpan: newElement.gridSpan?.columnSpan || 1,
          rowSpan: newElement.gridSpan?.rowSpan || 1,
        },
      ],
    }));

    setCurrentTemplate(updatedTemplate);
    setHistory((prev) => pushToHistory(prev, updatedTemplate));
  };

  // 요소 업데이트
  const handleUpdateElementInTemplate = (
    elementId: string,
    updates: Partial<BuilderElement>
  ) => {
    if (!currentTemplate) return;

    const updatedTemplate = {
      ...currentTemplate,
      elements: updateElementRecursive(
        currentTemplate.elements,
        elementId,
        updates
      ),
      metadata: updateTemplateMetadata(currentTemplate).metadata,
    };

    setCurrentTemplate(updatedTemplate);
    setHistory((prev) => pushToHistory(prev, updatedTemplate));
  };

  // 요소 삭제
  const handleDeleteElementFromTemplate = (elementId: string) => {
    if (!currentTemplate) return;

    const updatedTemplate = {
      ...currentTemplate,
      elements: deleteElementRecursive(currentTemplate.elements, elementId),
      metadata: updateTemplateMetadata(currentTemplate).metadata,
    };

    // 그리드에서도 요소 제거
    setGridLayout((prev) => ({
      ...prev,
      elements: prev.elements.filter((el) => el.elementId !== elementId),
    }));

    setCurrentTemplate(updatedTemplate);
    setHistory((prev) => pushToHistory(prev, updatedTemplate));
    setSelectedElementId((prev) => (prev === elementId ? null : prev));
  };

  // 요소 이동 (드래그 앤 드랍)
  const handleMoveElement = (activeId: string, overId: string | null) => {
    if (!currentTemplate) return;

    const elements = [...currentTemplate.elements];
    const activeIndex = elements.findIndex((el) => el.id === activeId);

    if (activeIndex === -1) return;

    // overId가 null이면 맨 끝으로 이동 (캔버스에 드롭)
    if (!overId) {
      const [movedElement] = elements.splice(activeIndex, 1);
      elements.push(movedElement);
    } else {
      const overIndex = elements.findIndex((el) => el.id === overId);
      if (overIndex === -1 || activeIndex === overIndex) return;

      // 요소 순서 변경
      const [movedElement] = elements.splice(activeIndex, 1);
      elements.splice(overIndex, 0, movedElement);
    }

    const updatedTemplate = {
      ...currentTemplate,
      elements,
      metadata: updateTemplateMetadata(currentTemplate).metadata,
    };

    console.log(
      "Updated template elements:",
      elements.map((el) => el.id)
    );
    setCurrentTemplate(updatedTemplate);
    setHistory((prev) => pushToHistory(prev, updatedTemplate));
  };

  // 요소 선택
  const handleSelectElement = (elementId: string | null) => {
    setSelectedElementId(elementId);
  };

  const handleSelectElementById = (element: BuilderElement) => {
    setSelectedElementId(element.id);
  };

  // 히스토리 관리
  const handleUndoAction = () => {
    const newHistory = handleUndo(history);
    if (newHistory) {
      setHistory(newHistory);
      setCurrentTemplate(newHistory.present);
    }
  };

  const handleRedoAction = () => {
    const newHistory = handleRedo(history);
    if (newHistory) {
      setHistory(newHistory);
      setCurrentTemplate(newHistory.present);
    }
  };

  // 템플릿 저장
  const handleSaveTemplate = () => {
    if (currentTemplate) {
      saveTemplateToStorage(currentTemplate);
    }
  };

  // 선택된 요소 찾기
  const selectedElement =
    selectedElementId && currentTemplate
      ? findElementById(currentTemplate.elements, selectedElementId)
      : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <BuilderHeader
        currentTemplate={currentTemplate}
        onSave={handleSaveTemplate}
        onUndo={handleUndoAction}
        onRedo={handleRedoAction}
        canUndo={canUndo(history)}
        canRedo={canRedo(history)}
      />

      <div className="flex h-[calc(100vh-64px)]">
        <ElementSidebar
          onAddElement={handleAddElementToTemplate}
          gridLayout={gridLayout}
          onGridLayoutChange={setGridLayout}
        />

        <BuilderCanvas
          currentTemplate={currentTemplate}
          selectedElementId={selectedElementId}
          onSelectElement={handleSelectElement}
          onSelectElementById={handleSelectElementById}
          onDeleteElement={handleDeleteElementFromTemplate}
          onMoveElement={handleMoveElement}
          onAddElement={handleAddElementToTemplate}
          gridLayout={gridLayout}
          onGridLayoutChange={setGridLayout}
        />

        <div className="w-80 bg-white border-l border-gray-200 p-4 overflow-y-auto">
          <PropertyPanel
            selectedElement={selectedElement}
            onUpdateElement={handleUpdateElementInTemplate}
            onDeleteElement={handleDeleteElementFromTemplate}
            gridLayout={gridLayout}
            onGridLayoutChange={setGridLayout}
          />
        </div>
      </div>
    </div>
  );
}
