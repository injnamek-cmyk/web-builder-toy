export interface GridLayoutSettings {
  columns: number;
  rows: number;
  gap: number;
  autoFit: boolean;
}

export interface GridPosition {
  column: number;
  row: number;
  columnSpan: number;
  rowSpan: number;
}

export interface GridElement extends GridPosition {
  elementId: string;
}

export interface GridLayoutState {
  settings: GridLayoutSettings;
  elements: GridElement[];
  isGridVisible: boolean;
}

export interface GridLayoutActions {
  updateSettings: (settings: GridLayoutSettings) => void;
  addElementToGrid: (elementId: string, position: GridPosition) => void;
  moveElementInGrid: (elementId: string, newPosition: GridPosition) => void;
  removeElementFromGrid: (elementId: string) => void;
  toggleGridVisibility: () => void;
  snapToGrid: (x: number, y: number) => GridPosition;
}
