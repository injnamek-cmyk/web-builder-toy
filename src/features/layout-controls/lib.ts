import {
  GridLayoutSettings,
  GridPosition,
  GridElement,
  GridLayoutState,
} from "./model";

// 기본 그리드 설정
export const defaultGridSettings: GridLayoutSettings = {
  columns: 12,
  rows: 8,
  gap: 16,
  autoFit: true,
};

// 그리드 설정 업데이트
export function updateGridSettings(
  currentState: GridLayoutState,
  newSettings: GridLayoutSettings
): GridLayoutState {
  return {
    ...currentState,
    settings: newSettings,
  };
}

// 요소를 그리드에 추가
export function addElementToGrid(
  currentState: GridLayoutState,
  elementId: string,
  position: GridPosition
): GridLayoutState {
  // 기존 요소가 있다면 제거
  const filteredElements = currentState.elements.filter(
    (el) => el.elementId !== elementId
  );

  // 새 요소 추가
  const newElement: GridElement = {
    elementId,
    ...position,
  };

  return {
    ...currentState,
    elements: [...filteredElements, newElement],
  };
}

// 그리드에서 요소 이동
export function moveElementInGrid(
  currentState: GridLayoutState,
  elementId: string,
  newPosition: GridPosition
): GridLayoutState {
  return {
    ...currentState,
    elements: currentState.elements.map((el) =>
      el.elementId === elementId ? { ...el, ...newPosition } : el
    ),
  };
}

// 그리드에서 요소 제거
export function removeElementFromGrid(
  currentState: GridLayoutState,
  elementId: string
): GridLayoutState {
  return {
    ...currentState,
    elements: currentState.elements.filter((el) => el.elementId !== elementId),
  };
}

// 그리드 가시성 토글
export function toggleGridVisibility(
  currentState: GridLayoutState
): GridLayoutState {
  return {
    ...currentState,
    isGridVisible: !currentState.isGridVisible,
  };
}

// 좌표를 그리드 위치로 스냅 (단순화된 버전)
export function snapToGrid(
  x: number,
  y: number,
  settings: GridLayoutSettings,
  containerWidth: number,
  containerHeight: number
): GridPosition {
  // 패딩을 고려한 실제 그리드 영역 계산
  const padding = 16;
  const actualWidth = containerWidth - padding * 2;
  const actualHeight = containerHeight - padding * 2;

  // 패딩을 제외한 상대 좌표로 변환
  const relativeX = Math.max(0, x - padding);
  const relativeY = Math.max(0, y - padding);

  // 간격을 고려한 셀 크기 계산
  const totalGapWidth = (settings.columns - 1) * settings.gap;
  const totalGapHeight = (settings.rows - 1) * settings.gap;

  const cellWidth = (actualWidth - totalGapWidth) / settings.columns;
  const cellHeight = (actualHeight - totalGapHeight) / settings.rows;

  // 간단한 그리드 인덱스 계산
  const column = Math.min(
    settings.columns - 1,
    Math.max(0, Math.floor(relativeX / (cellWidth + settings.gap)))
  );
  const row = Math.min(
    settings.rows - 1,
    Math.max(0, Math.floor(relativeY / (cellHeight + settings.gap)))
  );

  console.log("Simple snap calculation:", {
    x,
    y,
    relativeX,
    relativeY,
    cellWidth,
    cellHeight,
    column,
    row,
    containerWidth,
    containerHeight,
  });

  return {
    column,
    row,
    columnSpan: 1,
    rowSpan: 1,
  };
}

// 그리드 위치를 CSS Grid 스타일로 변환
export function gridPositionToCSS(position: GridPosition): React.CSSProperties {
  return {
    gridColumn: `${position.column + 1} / span ${position.columnSpan}`,
    gridRow: `${position.row + 1} / span ${position.rowSpan}`,
  };
}

// 그리드 설정을 CSS Grid 스타일로 변환
export function gridSettingsToCSS(
  settings: GridLayoutSettings
): React.CSSProperties {
  return {
    display: "grid",
    gridTemplateColumns: `repeat(${settings.columns}, 1fr)`,
    gridTemplateRows: `repeat(${settings.rows}, 1fr)`,
    gap: `${settings.gap}px`,
  };
}

// 그리드 초기 상태 생성
export function createInitialGridState(): GridLayoutState {
  return {
    settings: defaultGridSettings,
    elements: [],
    isGridVisible: false,
  };
}
