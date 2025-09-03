"use client";

import { Button } from "@/shared/ui";
import { Template } from "@/shared/types";

interface HomeHeaderProps {
  selectedTemplate: Template | null;
  onStartBuilding: () => void;
}

export function HomeHeader({
  selectedTemplate,
  onStartBuilding,
}: HomeHeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-gray-900">웹 빌더</h1>
            <span className="ml-2 text-sm text-gray-500">토이 프로젝트</span>
          </div>
          <Button
            onClick={onStartBuilding}
            disabled={!selectedTemplate}
            className="bg-blue-600 hover:bg-blue-700"
          >
            빌더 시작하기
          </Button>
        </div>
      </div>
    </header>
  );
}
