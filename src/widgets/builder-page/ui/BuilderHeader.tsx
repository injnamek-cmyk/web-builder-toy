"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/shared/ui";
import { Template } from "@/shared/types";

interface BuilderHeaderProps {
  currentTemplate: Template | null;
  onSave: () => void;
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

export function BuilderHeader({
  currentTemplate,
  onSave,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}: BuilderHeaderProps) {
  const router = useRouter();

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/")}
              className="text-gray-600 hover:text-gray-900"
            >
              ← 홈으로
            </Button>
            <h1 className="text-xl font-semibold text-gray-900">웹 빌더</h1>
            <span className="text-sm text-gray-500">
              {currentTemplate?.name || "새 프로젝트"}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onUndo}
              disabled={!canUndo}
            >
              실행 취소
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onRedo}
              disabled={!canRedo}
            >
              다시 실행
            </Button>
            <Button
              onClick={onSave}
              disabled={!currentTemplate}
              className="bg-blue-600 hover:bg-blue-700"
            >
              저장
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
