"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui";
import { BuilderElement, Template } from "@/shared/types";
import { ElementRenderer } from "@/features/element-editing";

interface BuilderCanvasProps {
  currentTemplate: Template | null;
  selectedElementId: string | null;
  onSelectElement: (elementId: string | null) => void;
  onSelectElementById: (element: BuilderElement) => void;
  onDeleteElement: (elementId: string) => void;
}

export function BuilderCanvas({
  currentTemplate,
  selectedElementId,
  onSelectElement,
  onSelectElementById,
  onDeleteElement,
}: BuilderCanvasProps) {
  const handleCanvasClick = () => {
    onSelectElement(null);
  };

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
      <ElementRenderer
        key={element.id}
        element={element}
        isSelected={isSelected}
        selectedElementId={selectedElementId}
        onSelect={onSelectElementById}
        onDelete={onDeleteElement}
      />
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
              className="min-h-[500px] p-4 border-2 border-dashed border-gray-300 rounded-lg"
              onClick={handleCanvasClick}
            >
              {currentTemplate?.elements.length === 0 ? (
                <div className="flex items-center justify-center h-full text-gray-500">
                  <div className="text-center">
                    <p className="text-lg mb-2">빈 캔버스</p>
                    <p className="text-sm">
                      왼쪽 사이드바에서 요소를 추가해보세요
                    </p>
                  </div>
                </div>
              ) : (
                currentTemplate?.elements.map(renderElement)
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
