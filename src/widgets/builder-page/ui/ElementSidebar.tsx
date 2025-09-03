"use client";

import { useDraggable } from "@dnd-kit/core";
import { Card, CardContent, CardHeader, CardTitle, Button } from "@/shared/ui";

interface ElementSidebarProps {
  onAddElement: (type: "text" | "image" | "button" | "container") => void;
}

// 드래그 가능한 요소 버튼 컴포넌트
function DraggableElementButton({
  type,
  children,
  onAddElement,
}: {
  type: "text" | "image" | "button" | "container";
  children: React.ReactNode;
  onAddElement: (type: "text" | "image" | "button" | "container") => void;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: `sidebar-${type}`,
      data: {
        type: "sidebar-element",
        elementType: type,
      },
    });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={isDragging ? "opacity-50" : ""}
    >
      <Button
        variant="outline"
        className="w-full justify-start"
        onClick={() => onAddElement(type)}
      >
        {children}
      </Button>
    </div>
  );
}

export function ElementSidebar({ onAddElement }: ElementSidebarProps) {
  return (
    <div className="w-80 bg-white border-r border-gray-200 p-4 overflow-y-auto">
      <div className="space-y-4">
        {/* 요소 추가 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">요소 추가</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <DraggableElementButton type="text" onAddElement={onAddElement}>
              📝 텍스트
            </DraggableElementButton>
            <DraggableElementButton type="image" onAddElement={onAddElement}>
              🖼️ 이미지
            </DraggableElementButton>
            <DraggableElementButton type="button" onAddElement={onAddElement}>
              🔘 버튼
            </DraggableElementButton>
            <DraggableElementButton
              type="container"
              onAddElement={onAddElement}
            >
              📦 컨테이너
            </DraggableElementButton>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
