"use client";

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
  const baseStyle = {
    ...element.style,
    border: "1px solid transparent", // 항상 투명한 테두리로 고정
    cursor: "pointer",
    position: "relative" as const,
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
          key={element.id}
          style={baseStyle}
          onClick={handleClick}
          className={
            isSelected
              ? "ring-2 ring-blue-400 ring-opacity-60 shadow-lg shadow-blue-200/30 bg-blue-50/30 rounded-md"
              : ""
          }
        >
          {renderDeleteButton()}
          <TextTag>{element.content}</TextTag>
        </div>
      );

    case "image":
      return (
        <div
          key={element.id}
          style={baseStyle}
          onClick={handleClick}
          className={
            isSelected
              ? "ring-2 ring-blue-400 ring-opacity-60 shadow-lg shadow-blue-200/30 bg-blue-50/30 rounded-md"
              : ""
          }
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
          key={element.id}
          style={baseStyle}
          onClick={handleClick}
          className={
            isSelected
              ? "ring-2 ring-blue-400 ring-opacity-60 shadow-lg shadow-blue-200/30 bg-blue-50/30 rounded-md"
              : ""
          }
        >
          {renderDeleteButton()}
          <button style={element.style}>{element.content}</button>
        </div>
      );

    case "container":
      return (
        <div
          key={element.id}
          style={baseStyle}
          onClick={handleClick}
          className={
            isSelected
              ? "ring-2 ring-blue-400 ring-opacity-60 shadow-lg shadow-blue-200/30 bg-blue-50/30 rounded-md"
              : ""
          }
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
