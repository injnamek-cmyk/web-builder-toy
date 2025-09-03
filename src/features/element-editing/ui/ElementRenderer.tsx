"use client";

import { BuilderElement } from "@/shared/types";

interface ElementRendererProps {
  element: BuilderElement;
  selectedElementId: string | null;
  onSelect: (element: BuilderElement) => void;
  onDelete: (elementId: string) => void;
}

export function ElementRenderer({
  element,
  selectedElementId,
  onSelect,
  onDelete,
}: ElementRendererProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(element);
  };

  switch (element.type) {
    case "text":
      const TextTag = element.tag || "p";
      return (
        <TextTag
          style={{
            width: element.style?.width || "auto",
            height: element.style?.height || "auto",
            margin: element.style?.margin || "0",
            padding: element.style?.padding || "8px",
            backgroundColor: element.style?.backgroundColor || "transparent",
            color: element.style?.color || "inherit",
            fontSize: element.style?.fontSize || "inherit",
            fontWeight: element.style?.fontWeight || "inherit",
            textAlign: element.style?.textAlign || "left",
            borderRadius: element.style?.borderRadius || "0",
            border: element.style?.border || "none",
            cursor: "pointer",
            display: "inline-block",
            transition: "all 0.2s ease",
          }}
          onClick={handleClick}
        >
          {element.content}
        </TextTag>
      );

    case "image":
      return (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={element.src}
          alt={element.alt}
          style={{
            width: element.style?.width || "100%",
            height: element.style?.height || "auto",
            margin: element.style?.margin || "0",
            padding: element.style?.padding || "0",
            backgroundColor: element.style?.backgroundColor || "transparent",
            borderRadius: element.style?.borderRadius || "0",
            border: element.style?.border || "none",
            cursor: "pointer",
            display: "inline-block",
            transition: "all 0.2s ease",
          }}
          onClick={handleClick}
        />
      );

    case "button":
      return (
        <button
          style={{
            width: element.style?.width || "auto",
            height: element.style?.height || "auto",
            margin: element.style?.margin || "0",
            padding: element.style?.padding || "8px 16px",
            backgroundColor: element.style?.backgroundColor || "#3b82f6",
            color: element.style?.color || "white",
            fontSize: element.style?.fontSize || "14px",
            fontWeight: element.style?.fontWeight || "500",
            textAlign: element.style?.textAlign || "center",
            borderRadius: element.style?.borderRadius || "4px",
            border: element.style?.border || "none",
            cursor: "pointer",
            display: "inline-block",
            transition: "all 0.2s ease",
          }}
          onClick={handleClick}
        >
          {element.content}
        </button>
      );

    case "container":
      return (
        <div
          style={{
            width: element.style?.width || "auto",
            height: element.style?.height || "auto",
            margin: element.style?.margin || "0",
            padding: element.style?.padding || "8px",
            backgroundColor: element.style?.backgroundColor || "transparent",
            borderRadius: element.style?.borderRadius || "0",
            border: element.style?.border || "1px solid #e5e7eb",
            cursor: "pointer",
            display: "inline-block",
            transition: "all 0.2s ease",
          }}
          onClick={handleClick}
        >
          {element.children?.map((child) => (
            <ElementRenderer
              key={child.id}
              element={child}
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
