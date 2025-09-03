"use client";

import { Card, CardContent, CardHeader, CardTitle, Button } from "@/shared/ui";
import { GridLayoutPanel, GridLayoutState } from "@/features/layout-controls";

interface ElementSidebarProps {
  onAddElement: (type: "text" | "image" | "button" | "container") => void;
  gridLayout: GridLayoutState;
  onGridLayoutChange: (gridLayout: GridLayoutState) => void;
}

export function ElementSidebar({
  onAddElement,
  gridLayout,
  onGridLayoutChange,
}: ElementSidebarProps) {
  return (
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
              onClick={() => onAddElement("text")}
            >
              📝 텍스트
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddElement("image")}
            >
              🖼️ 이미지
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddElement("button")}
            >
              🔘 버튼
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddElement("container")}
            >
              📦 컨테이너
            </Button>
          </CardContent>
        </Card>

        {/* 그리드 레이아웃 설정 */}
        <GridLayoutPanel
          settings={gridLayout.settings}
          onSettingsChange={(settings) =>
            onGridLayoutChange({ ...gridLayout, settings })
          }
        />

        {/* 그리드 가시성 토글 */}
        <Card>
          <CardContent className="pt-6">
            <Button
              variant={gridLayout.isGridVisible ? "default" : "outline"}
              onClick={() =>
                onGridLayoutChange({
                  ...gridLayout,
                  isGridVisible: !gridLayout.isGridVisible,
                })
              }
              className="w-full"
            >
              {gridLayout.isGridVisible
                ? "그리드 가이드 숨기기"
                : "그리드 가이드 보이기"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
