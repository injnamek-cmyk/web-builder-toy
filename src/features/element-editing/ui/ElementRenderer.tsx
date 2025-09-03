"use client";

import { Button } from "@/shared/ui";
import { BuilderElement } from "@/shared/types";

interface ElementRendererProps {
  element: BuilderElement;
  isSelected: boolean;
  onSelect: (element: BuilderElement) => void;
  onDelete: (elementId: string) => void;
}

export function ElementRenderer({
  element,
  isSelected,
  onSelect,
  onDelete,
}: ElementRendererProps) {
  const baseStyle = {
    ...element.style,
    border: isSelected ? "2px solid #3b82f6" : "1px solid transparent",
    cursor: "pointer",
    position: "relative" as const,
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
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
        className="absolute -top-2 -right-2 z-10"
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
        <div key={element.id} style={baseStyle} onClick={handleClick}>
          {renderDeleteButton()}
          <TextTag>{element.content}</TextTag>
        </div>
      );

    case "image":
      return (
        <div key={element.id} style={baseStyle} onClick={handleClick}>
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
        <div key={element.id} style={baseStyle} onClick={handleClick}>
          {renderDeleteButton()}
          <button style={element.style}>{element.content}</button>
        </div>
      );

    case "container":
      return (
        <div key={element.id} style={baseStyle} onClick={handleClick}>
          {renderDeleteButton()}
          {element.children?.map((child) => (
            <ElementRenderer
              key={child.id}
              element={child}
              isSelected={false} // 자식 요소는 별도로 선택 관리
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
