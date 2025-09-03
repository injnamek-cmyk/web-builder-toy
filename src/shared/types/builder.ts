// 웹 빌더의 핵심 타입 정의

export interface ElementStyle {
  // 레이아웃
  width?: string;
  height?: string;
  margin?: string;
  padding?: string;
  display?: "block" | "inline" | "flex" | "grid";

  // 텍스트 스타일
  fontSize?: string;
  fontWeight?: string;
  color?: string;
  textAlign?: "left" | "center" | "right" | "justify";
  fontFamily?: string;

  // 배경
  backgroundColor?: string;
  backgroundImage?: string;

  // 테두리
  border?: string;
  borderRadius?: string;

  // 위치
  position?: "static" | "relative" | "absolute" | "fixed";
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  zIndex?: number;
}

export interface BaseElement {
  id: string;
  type: ElementType;
  style: ElementStyle;
  content?: string;
  children?: BuilderElement[];
  gridSpan?: {
    columnSpan: number;
    rowSpan: number;
  };
}

export interface TextElement extends BaseElement {
  type: "text";
  content: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
}

export interface ImageElement extends BaseElement {
  type: "image";
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ButtonElement extends BaseElement {
  type: "button";
  content: string;
  href?: string;
  onClick?: string;
}

export interface ContainerElement extends BaseElement {
  type: "container";
  children: BuilderElement[];
  layout?: "flex" | "grid" | "block";
}

export type ElementType = "text" | "image" | "button" | "container";

export type BuilderElement =
  | TextElement
  | ImageElement
  | ButtonElement
  | ContainerElement;

export interface Template {
  id: string;
  name: string;
  description: string;
  thumbnail?: string;
  elements: BuilderElement[];
  metadata: {
    createdAt: Date;
    updatedAt: Date;
    version: string;
  };
}

export interface BuilderState {
  currentTemplate: Template | null;
  selectedElementId: string | null;
  isEditing: boolean;
  history: {
    past: Template[];
    present: Template | null;
    future: Template[];
  };
}

// 서버 드리븐 UI를 위한 JSON 스키마
export interface ServerDrivenUI {
  version: string;
  template: {
    id: string;
    name: string;
    elements: BuilderElement[];
  };
  metadata: {
    generatedAt: Date;
    source: "ai" | "user" | "template";
    tags: string[];
  };
}
