import { Template } from "@/shared/types";
import { HistoryState } from "./model";

// History 기능의 비즈니스 로직

/**
 * 히스토리에 새 상태를 추가하는 함수
 */
export function pushToHistory(
  currentState: HistoryState,
  newTemplate: Template
): HistoryState {
  const newPast = [...currentState.past, currentState.present].filter(
    (t): t is Template => t !== null
  );

  // 최대 히스토리 크기 제한
  if (newPast.length > currentState.maxHistorySize) {
    newPast.shift(); // 가장 오래된 항목 제거
  }

  return {
    ...currentState,
    past: newPast,
    present: newTemplate,
    future: [], // 새 상태가 추가되면 future는 초기화
  };
}

/**
 * 실행 취소를 처리하는 함수
 */
export function handleUndo(currentState: HistoryState): HistoryState | null {
  if (currentState.past.length === 0) {
    return null; // 실행 취소할 항목이 없음
  }

  const previous = currentState.past[currentState.past.length - 1];
  const newPast = currentState.past.slice(0, -1);

  return {
    ...currentState,
    past: newPast,
    present: previous,
    future: [currentState.present, ...currentState.future].filter(
      (t): t is Template => t !== null
    ),
  };
}

/**
 * 다시 실행을 처리하는 함수
 */
export function handleRedo(currentState: HistoryState): HistoryState | null {
  if (currentState.future.length === 0) {
    return null; // 다시 실행할 항목이 없음
  }

  const next = currentState.future[0];
  const newFuture = currentState.future.slice(1);

  return {
    ...currentState,
    past: [...currentState.past, currentState.present].filter(
      (t): t is Template => t !== null
    ),
    present: next,
    future: newFuture,
  };
}

/**
 * 실행 취소 가능 여부를 확인하는 함수
 */
export function canUndo(currentState: HistoryState): boolean {
  return currentState.past.length > 0;
}

/**
 * 다시 실행 가능 여부를 확인하는 함수
 */
export function canRedo(currentState: HistoryState): boolean {
  return currentState.future.length > 0;
}

/**
 * 히스토리를 초기화하는 함수
 */
export function clearHistory(): HistoryState {
  return {
    past: [],
    present: null,
    future: [],
    maxHistorySize: 50,
  };
}
