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

  const baseStyle = {
    ...element.style,
    border: "1px solid transparent", // 항상 투명한 테두리로 고정
    cursor: isDragging ? "grabbing" : "grab",
    position: "relative" as const,
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    opacity: isDragging ? 0.3 : 1,
    transition: isDragging ? "none" : "all 0.2s ease",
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
          style={baseStyle}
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
          <TextTag>{element.content}</TextTag>
        </div>
      );

    case "image":
      return (
        <div
          ref={setNodeRef}
          style={baseStyle}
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
            style={{ width: "100%", height: "auto" }}
          />
        </div>
      );

    case "button":
      return (
        <div
          ref={setNodeRef}
          style={{
            position: "relative" as const,
            cursor: isDragging ? "grabbing" : "grab",
            transform: transform
              ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
              : undefined,
            opacity: isDragging ? 0.3 : 1,
            transition: isDragging ? "none" : "all 0.2s ease",
            display: "inline-block", // 버튼 크기에 맞게 조정
          }}
          onClick={handleClick}
          {...listeners}
          {...attributes}
        >
          {renderDeleteButton()}
          <button
            style={{
              ...element.style,
              cursor: isDragging ? "grabbing" : "grab",
            }}
            className={
              isSelected
                ? "ring-2 ring-blue-400 ring-opacity-60 shadow-lg shadow-blue-200/30 bg-blue-50/30 rounded-md"
                : isDragging
                ? "ring-2 ring-gray-300 ring-opacity-40"
                : "hover:ring-1 hover:ring-gray-200 hover:shadow-sm"
            }
          >
            {element.content}
          </button>
        </div>
      );

    case "container":
      return (
        <div
          ref={setNodeRef}
          style={baseStyle}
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
      );

    default:
      return null;
  }
}
