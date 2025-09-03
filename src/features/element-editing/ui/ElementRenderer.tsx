"use client";

import { useDraggable } from "@dnd-kit/core";
import { Button } from "@/shared/ui";
import { BuilderElement } from "@/shared/types";

interface ElementRendererProps {
  element: BuilderElement;
  isSelected: boolean;
  selectedElementId: string | null;
  onSelect: (element: BuilderElement) => void;
  onDelete: (elementId: string) => void;
}

export function ElementRenderer({
  element,
  isSelected,
  selectedElementId,
  onSelect,
  onDelete,
}: ElementRendererProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: element.id,
    });

  // 선택 박스용 스타일 (레이아웃 관련 스타일만 적용)
  const wrapperStyle = {
    // 레이아웃 관련 스타일만 적용 (width, height, margin, padding 등)
    width: element.style?.width,
    height: element.style?.height,
    margin: element.style?.margin,
    padding: element.style?.padding,
    border: "1px solid transparent", // 항상 투명한 테두리로 고정
    cursor: isDragging ? "grabbing" : "grab",
    position: "relative" as const,
    display: "inline-block", // 기본적으로 inline-block으로 설정
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    opacity: isDragging ? 0.3 : 1,
    transition: isDragging ? "none" : "all 0.2s ease",
  };

  // 실제 요소용 스타일 (시각적 스타일만 적용)
  const elementStyle = {
    // 시각적 스타일만 적용 (backgroundColor, color, fontSize 등)
    backgroundColor: element.style?.backgroundColor,
    color: element.style?.color,
    fontSize: element.style?.fontSize,
    fontWeight: element.style?.fontWeight,
    textAlign: element.style?.textAlign,
    borderRadius: element.style?.borderRadius,
    border: element.style?.border,
    // 레이아웃 스타일은 제외 (width, height, margin, padding 등)
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log("Element clicked:", element.id, "isSelected:", isSelected);
    onSelect(element);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(element.id);
  };

  const renderDeleteButton = () => {
    if (!isSelected) return null;

    return (
      <Button
        size="sm"
        variant="destructive"
        className="absolute -top-2 -right-2 z-20 h-5 w-5 p-0 rounded-full shadow-md hover:shadow-lg transition-shadow duration-200"
        onClick={handleDelete}
      >
        ×
      </Button>
    );
  };

  switch (element.type) {
    case "text":
      const TextTag = element.tag || "p";
      return (
        <div
          ref={setNodeRef}
          style={wrapperStyle}
          onClick={handleClick}
          className={
            isSelected
              ? "ring-2 ring-blue-400 ring-opacity-60 shadow-lg shadow-blue-200/30 bg-blue-50/30 rounded-md"
              : isDragging
              ? "ring-2 ring-gray-300 ring-opacity-40"
              : "hover:ring-1 hover:ring-gray-200 hover:shadow-sm"
          }
          {...listeners}
          {...attributes}
        >
          {renderDeleteButton()}
          <TextTag style={elementStyle}>{element.content}</TextTag>
        </div>
      );

    case "image":
      return (
        <div
          ref={setNodeRef}
          style={wrapperStyle}
          onClick={handleClick}
          className={
            isSelected
              ? "ring-2 ring-blue-400 ring-opacity-60 shadow-lg shadow-blue-200/30 bg-blue-50/30 rounded-md"
              : isDragging
              ? "ring-2 ring-gray-300 ring-opacity-40"
              : "hover:ring-1 hover:ring-gray-200 hover:shadow-sm"
          }
          {...listeners}
          {...attributes}
        >
          {renderDeleteButton()}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={element.src}
            alt={element.alt}
            style={{
              width: "100%",
              height: "auto",
              ...elementStyle, // borderRadius 등 시각적 스타일 적용
            }}
          />
        </div>
      );

    case "button":
      return (
        <div
          ref={setNodeRef}
          style={wrapperStyle}
          onClick={handleClick}
          className={
            isSelected
              ? "ring-2 ring-blue-400 ring-opacity-60 shadow-lg shadow-blue-200/30 bg-blue-50/30 rounded-md"
              : isDragging
              ? "ring-2 ring-gray-300 ring-opacity-40"
              : "hover:ring-1 hover:ring-gray-200 hover:shadow-sm"
          }
          {...listeners}
          {...attributes}
        >
          {renderDeleteButton()}
          <button
            style={{
              // 버튼에만 적용할 스타일들
              width: "100%", // 부모 컨테이너에 맞춤
              height: "100%", // 부모 컨테이너에 맞춤
              backgroundColor: element.style?.backgroundColor || "#3b82f6",
              color: element.style?.color || "white",
              fontSize: element.style?.fontSize || "14px",
              fontWeight: element.style?.fontWeight || "500",
              textAlign: element.style?.textAlign || "center",
              borderRadius: element.style?.borderRadius || "4px",
              border: element.style?.border || "none",
              cursor: isDragging ? "grabbing" : "pointer",
            }}
          >
            {element.content}
          </button>
        </div>
      );

    case "container":
      return (
        <div
          ref={setNodeRef}
          style={wrapperStyle}
          onClick={handleClick}
          className={
            isSelected
              ? "ring-2 ring-blue-400 ring-opacity-60 shadow-lg shadow-blue-200/30 bg-blue-50/30 rounded-md"
              : isDragging
              ? "ring-2 ring-gray-300 ring-opacity-40"
              : "hover:ring-1 hover:ring-gray-200 hover:shadow-sm"
          }
          {...listeners}
          {...attributes}
        >
          {renderDeleteButton()}
          <div style={elementStyle}>
            {element.children?.map((child) => (
              <ElementRenderer
                key={child.id}
                element={child}
                isSelected={selectedElementId === child.id}
                selectedElementId={selectedElementId}
                onSelect={onSelect}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
}
