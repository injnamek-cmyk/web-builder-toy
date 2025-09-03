"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Separator } from "@/shared/ui";
import { Template } from "@/shared/types";
import { defaultTemplates } from "@/shared/lib";
import {
  HomeHeader,
  TemplateGrid,
  EmptyTemplateCard,
  FeatureShowcase,
} from "@/widgets/home-page";
import {
  handleTemplateSelection,
  startProjectWithTemplate,
  saveTemplateAndNavigate,
} from "@/features/template-selection";
import { createNewTemplate } from "@/entities/template";

export function HomePage() {
  const router = useRouter();
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(
    null
  );

  const handleTemplateSelect = (template: Template | null) => {
    handleTemplateSelection(template, setSelectedTemplate);
  };

  const handleStartBuilding = () => {
    const newTemplate = startProjectWithTemplate(
      selectedTemplate,
      createNewTemplate
    );
    saveTemplateAndNavigate(newTemplate, router.push);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <HomeHeader
        selectedTemplate={selectedTemplate}
        onStartBuilding={handleStartBuilding}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            웹사이트를 쉽고 빠르게 만들어보세요
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            드래그 앤 드롭으로 직관적인 웹 빌더를 경험해보세요. 템플릿을
            선택하고 원하는 대로 편집하여 나만의 웹사이트를 만들어보세요.
          </p>
        </div>

        <Separator className="my-8" />

        {/* 템플릿 선택 섹션 */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            템플릿을 선택하세요
          </h3>
          <TemplateGrid
            templates={defaultTemplates}
            selectedTemplate={selectedTemplate}
            onSelectTemplate={handleTemplateSelect}
          />
        </div>

        {/* 빈 템플릿 옵션 */}
        <div className="text-center">
          <EmptyTemplateCard
            isSelected={selectedTemplate === null}
            onSelect={() => setSelectedTemplate(null)}
          />
        </div>

        {/* 기능 소개 */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
            주요 기능
          </h3>
          <FeatureShowcase />
        </div>
      </main>
    </div>
  );
}
