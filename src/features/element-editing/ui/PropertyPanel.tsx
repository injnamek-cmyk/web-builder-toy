"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Textarea,
  Button,
} from "@/shared/ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui";
import { BuilderElement, ElementStyle } from "@/shared/types";
import { GridLayoutState } from "@/features/layout-controls";

interface PropertyPanelProps {
  selectedElement: BuilderElement | null;
  onUpdateElement: (
    elementId: string,
    updates: Partial<BuilderElement>
  ) => void;
  onDeleteElement: (elementId: string) => void;
  gridLayout: GridLayoutState;
  onGridLayoutChange: (gridLayout: GridLayoutState) => void;
}

export function PropertyPanel({
  selectedElement,
  onUpdateElement,
  onDeleteElement,
  gridLayout,
  onGridLayoutChange,
}: PropertyPanelProps) {
  const [localStyle, setLocalStyle] = useState<ElementStyle>({});
  const [localContent, setLocalContent] = useState("");
  const [localGridSpan, setLocalGridSpan] = useState({
    columnSpan: 1,
    rowSpan: 1,
  });
  const [sizingMode, setSizingMode] = useState<"grid" | "manual">("grid");

  useEffect(() => {
    if (selectedElement) {
      setLocalStyle(selectedElement.style || {});
      setLocalContent(selectedElement.content || "");
      setLocalGridSpan(
        selectedElement.gridSpan || { columnSpan: 1, rowSpan: 1 }
      );
    }
  }, [selectedElement]);

  const handleStyleChange = (property: keyof ElementStyle, value: string) => {
    const newStyle = { ...localStyle, [property]: value };
    setLocalStyle(newStyle);

    if (selectedElement) {
      onUpdateElement(selectedElement.id, { style: newStyle });
    }
  };

  const handleContentChange = (value: string) => {
    setLocalContent(value);

    if (
      selectedElement &&
      (selectedElement.type === "text" || selectedElement.type === "button")
    ) {
      onUpdateElement(selectedElement.id, { content: value });
    }
  };

  const handleGridSpanChange = (
    property: "columnSpan" | "rowSpan",
    value: number
  ) => {
    const newGridSpan = { ...localGridSpan, [property]: value };
    setLocalGridSpan(newGridSpan);

    if (selectedElement) {
      console.log("Grid span change:", {
        elementId: selectedElement.id,
        property,
        value,
        newGridSpan,
        currentGridLayout: gridLayout,
      });

      // 1. 요소의 gridSpan 업데이트
      onUpdateElement(selectedElement.id, { gridSpan: newGridSpan });

      // 2. 그리드 레이아웃 상태 업데이트
      const existingGridElement = gridLayout.elements.find(
        (el) => el.elementId === selectedElement.id
      );

      let updatedGridElements;

      if (existingGridElement) {
        // 기존 그리드 요소 업데이트
        updatedGridElements = gridLayout.elements.map((el) =>
          el.elementId === selectedElement.id
            ? { ...el, [property]: value }
            : el
        );
      } else {
        // 새 그리드 요소 추가
        const newGridElement = {
          elementId: selectedElement.id,
          column: 0,
          row: 0,
          columnSpan: newGridSpan.columnSpan,
          rowSpan: newGridSpan.rowSpan,
        };
        updatedGridElements = [...gridLayout.elements, newGridElement];
      }

      // 그리드 레이아웃 상태 업데이트
      onGridLayoutChange({
        ...gridLayout,
        elements: updatedGridElements,
      });

      console.log("Grid layout updated:", {
        elementId: selectedElement.id,
        updatedGridElements,
        newGridLayout: {
          ...gridLayout,
          elements: updatedGridElements,
        },
      });

      // 3. 그리드 크기 모드일 때는 수동 크기 속성 제거
      if (sizingMode === "grid") {
        const updatedStyle = { ...localStyle };
        if (property === "columnSpan") {
          delete updatedStyle.width;
        }
        if (property === "rowSpan") {
          delete updatedStyle.height;
        }
        setLocalStyle(updatedStyle);
        onUpdateElement(selectedElement.id, { style: updatedStyle });
      }
    }
  };

  if (!selectedElement) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">속성 편집</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">편집할 요소를 선택하세요.</p>
        </CardContent>
      </Card>
    );
  }

  const handleDelete = () => {
    if (selectedElement) {
      onDeleteElement(selectedElement.id);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">속성 편집</CardTitle>
            <p className="text-sm text-gray-600">{selectedElement.type} 요소</p>
          </div>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            className="ml-2"
          >
            삭제
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 내용 편집 */}
        {(selectedElement.type === "text" ||
          selectedElement.type === "button") && (
          <div>
            <label className="block text-sm font-medium mb-2">내용</label>
            {selectedElement.type === "text" ? (
              <Textarea
                value={localContent}
                onChange={(e) => handleContentChange(e.target.value)}
                placeholder="텍스트 내용을 입력하세요"
                rows={3}
              />
            ) : (
              <Input
                value={localContent}
                onChange={(e) => handleContentChange(e.target.value)}
                placeholder="버튼 텍스트를 입력하세요"
              />
            )}
          </div>
        )}

        {/* 텍스트 요소 전용 속성 */}
        {selectedElement.type === "text" && (
          <div>
            <label className="block text-sm font-medium mb-2">태그</label>
            <Select
              value={selectedElement.tag || "p"}
              onValueChange={(value) =>
                onUpdateElement(selectedElement.id, {
                  tag: value as
                    | "h1"
                    | "h2"
                    | "h3"
                    | "h4"
                    | "h5"
                    | "h6"
                    | "p"
                    | "span",
                })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="h1">H1</SelectItem>
                <SelectItem value="h2">H2</SelectItem>
                <SelectItem value="h3">H3</SelectItem>
                <SelectItem value="h4">H4</SelectItem>
                <SelectItem value="h5">H5</SelectItem>
                <SelectItem value="h6">H6</SelectItem>
                <SelectItem value="p">P</SelectItem>
                <SelectItem value="span">Span</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {/* 이미지 요소 전용 속성 */}
        {selectedElement.type === "image" && (
          <div>
            <label className="block text-sm font-medium mb-2">이미지 URL</label>
            <Input
              value={selectedElement.src || ""}
              onChange={(e) =>
                onUpdateElement(selectedElement.id, { src: e.target.value })
              }
              placeholder="이미지 URL을 입력하세요"
            />
            <label className="block text-sm font-medium mb-2 mt-4">
              Alt 텍스트
            </label>
            <Input
              value={selectedElement.alt || ""}
              onChange={(e) =>
                onUpdateElement(selectedElement.id, { alt: e.target.value })
              }
              placeholder="이미지 설명을 입력하세요"
            />
          </div>
        )}

        {/* 크기 설정 방식 선택 */}
        <div className="space-y-3">
          <h4 className="font-medium">크기 설정</h4>
          <Select
            value={sizingMode}
            onValueChange={(value: "grid" | "manual") => {
              setSizingMode(value);
              if (selectedElement) {
                const updatedStyle = { ...localStyle };
                if (value === "grid") {
                  // 그리드 모드로 변경 시 수동 크기 속성 제거
                  delete updatedStyle.width;
                  delete updatedStyle.height;
                } else {
                  // 수동 모드로 변경 시 그리드 스팬을 1로 설정
                  setLocalGridSpan({ columnSpan: 1, rowSpan: 1 });
                  onUpdateElement(selectedElement.id, {
                    gridSpan: { columnSpan: 1, rowSpan: 1 },
                  });
                }
                setLocalStyle(updatedStyle);
                onUpdateElement(selectedElement.id, { style: updatedStyle });
              }
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="grid">그리드 크기</SelectItem>
              <SelectItem value="manual">수동 크기 (px)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* 그리드 레이아웃 속성 */}
        {sizingMode === "grid" && (
          <div className="space-y-3">
            <h4 className="font-medium">그리드 레이아웃</h4>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-2">
                  가로 칸 수
                </label>
                <Select
                  value={localGridSpan.columnSpan.toString()}
                  onValueChange={(value) =>
                    handleGridSpanChange("columnSpan", parseInt(value))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from(
                      { length: gridLayout.settings.columns },
                      (_, i) => i + 1
                    ).map((num) => (
                      <SelectItem key={num} value={num.toString()}>
                        {num}칸
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  세로 칸 수
                </label>
                <Select
                  value={localGridSpan.rowSpan.toString()}
                  onValueChange={(value) =>
                    handleGridSpanChange("rowSpan", parseInt(value))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from(
                      { length: gridLayout.settings.rows },
                      (_, i) => i + 1
                    ).map((num) => (
                      <SelectItem key={num} value={num.toString()}>
                        {num}칸
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        )}

        {/* 스타일 속성 */}
        <div className="space-y-3">
          <h4 className="font-medium">스타일</h4>

          {/* 크기 설정 */}
          {sizingMode === "manual" && (
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-2">너비</label>
                <div className="flex gap-2">
                  <Input
                    value={localStyle.width || ""}
                    onChange={(e) => handleStyleChange("width", e.target.value)}
                    placeholder="예: 100px, 50%"
                    className="flex-1"
                  />
                  <Select
                    value={localStyle.width || "default"}
                    onValueChange={(value) =>
                      handleStyleChange(
                        "width",
                        value === "default" ? "" : value
                      )
                    }
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue placeholder="선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">기본</SelectItem>
                      <SelectItem value="100%">100% (전체)</SelectItem>
                      <SelectItem value="75%">75%</SelectItem>
                      <SelectItem value="50%">50% (절반)</SelectItem>
                      <SelectItem value="33.33%">33% (1/3)</SelectItem>
                      <SelectItem value="25%">25% (1/4)</SelectItem>
                      <SelectItem value="20%">20% (1/5)</SelectItem>
                      <SelectItem value="100px">100px</SelectItem>
                      <SelectItem value="150px">150px</SelectItem>
                      <SelectItem value="200px">200px</SelectItem>
                      <SelectItem value="250px">250px</SelectItem>
                      <SelectItem value="300px">300px</SelectItem>
                      <SelectItem value="400px">400px</SelectItem>
                      <SelectItem value="500px">500px</SelectItem>
                      <SelectItem value="600px">600px</SelectItem>
                      <SelectItem value="auto">auto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">높이</label>
                <div className="flex gap-2">
                  <Input
                    value={localStyle.height || ""}
                    onChange={(e) =>
                      handleStyleChange("height", e.target.value)
                    }
                    placeholder="예: 200px, auto"
                    className="flex-1"
                  />
                  <Select
                    value={localStyle.height || "default"}
                    onValueChange={(value) =>
                      handleStyleChange(
                        "height",
                        value === "default" ? "" : value
                      )
                    }
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue placeholder="선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">기본</SelectItem>
                      <SelectItem value="50px">50px</SelectItem>
                      <SelectItem value="100px">100px</SelectItem>
                      <SelectItem value="150px">150px</SelectItem>
                      <SelectItem value="200px">200px</SelectItem>
                      <SelectItem value="250px">250px</SelectItem>
                      <SelectItem value="300px">300px</SelectItem>
                      <SelectItem value="400px">400px</SelectItem>
                      <SelectItem value="500px">500px</SelectItem>
                      <SelectItem value="auto">auto</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {/* 폰트 크기 */}
          <div>
            <label className="block text-sm font-medium mb-2">폰트 크기</label>
            <Input
              value={localStyle.fontSize || ""}
              onChange={(e) => handleStyleChange("fontSize", e.target.value)}
              placeholder="예: 16px, 1.2rem"
            />
          </div>

          {/* 폰트 굵기 */}
          <div>
            <label className="block text-sm font-medium mb-2">폰트 굵기</label>
            <Select
              value={localStyle.fontWeight || "normal"}
              onValueChange={(value) => handleStyleChange("fontWeight", value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="bold">Bold</SelectItem>
                <SelectItem value="100">100</SelectItem>
                <SelectItem value="200">200</SelectItem>
                <SelectItem value="300">300</SelectItem>
                <SelectItem value="400">400</SelectItem>
                <SelectItem value="500">500</SelectItem>
                <SelectItem value="600">600</SelectItem>
                <SelectItem value="700">700</SelectItem>
                <SelectItem value="800">800</SelectItem>
                <SelectItem value="900">900</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* 텍스트 색상 */}
          <div>
            <label className="block text-sm font-medium mb-2">
              텍스트 색상
            </label>
            <div className="flex gap-2">
              <Input
                value={localStyle.color || ""}
                onChange={(e) => handleStyleChange("color", e.target.value)}
                placeholder="예: #000000"
                className="flex-1"
              />
              <input
                type="color"
                value={localStyle.color || "#000000"}
                onChange={(e) => handleStyleChange("color", e.target.value)}
                className="w-10 h-10 rounded border"
              />
            </div>
          </div>

          {/* 배경 색상 */}
          <div>
            <label className="block text-sm font-medium mb-2">배경 색상</label>
            <div className="flex gap-2">
              <Input
                value={localStyle.backgroundColor || ""}
                onChange={(e) =>
                  handleStyleChange("backgroundColor", e.target.value)
                }
                placeholder="예: #ffffff"
                className="flex-1"
              />
              <input
                type="color"
                value={localStyle.backgroundColor || "#ffffff"}
                onChange={(e) =>
                  handleStyleChange("backgroundColor", e.target.value)
                }
                className="w-10 h-10 rounded border"
              />
            </div>
          </div>

          {/* 패딩 */}
          <div>
            <label className="block text-sm font-medium mb-2">패딩</label>
            <Input
              value={localStyle.padding || ""}
              onChange={(e) => handleStyleChange("padding", e.target.value)}
              placeholder="예: 20px, 10px 20px"
            />
          </div>

          {/* 마진 */}
          <div>
            <label className="block text-sm font-medium mb-2">마진</label>
            <Input
              value={localStyle.margin || ""}
              onChange={(e) => handleStyleChange("margin", e.target.value)}
              placeholder="예: 10px, 10px auto"
            />
          </div>

          {/* 텍스트 정렬 */}
          <div>
            <label className="block text-sm font-medium mb-2">
              텍스트 정렬
            </label>
            <Select
              value={localStyle.textAlign || "left"}
              onValueChange={(value) => handleStyleChange("textAlign", value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="left">왼쪽</SelectItem>
                <SelectItem value="center">가운데</SelectItem>
                <SelectItem value="right">오른쪽</SelectItem>
                <SelectItem value="justify">양쪽 정렬</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* 테두리 반경 */}
          <div>
            <label className="block text-sm font-medium mb-2">
              테두리 반경
            </label>
            <Input
              value={localStyle.borderRadius || ""}
              onChange={(e) =>
                handleStyleChange("borderRadius", e.target.value)
              }
              placeholder="예: 8px, 50%"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
