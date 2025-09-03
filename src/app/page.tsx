"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useBuilder } from "@/hooks/useBuilder";
import { defaultTemplates } from "@/lib/templates";
import { Template } from "@/types/builder";

export default function Home() {
  const router = useRouter();
  const { createNewTemplate } = useBuilder();
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(
    null
  );

  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template);
  };

  const handleStartBuilding = () => {
    if (selectedTemplate) {
      // 선택된 템플릿으로 새 프로젝트 시작
      const newTemplate = {
        ...selectedTemplate,
        id: `project-${Date.now()}`,
        name: `${selectedTemplate.name} - 새 프로젝트`,
        elements: [...selectedTemplate.elements], // 요소들 복사
        metadata: {
          ...selectedTemplate.metadata,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      };
      // 로컬 스토리지에 저장하고 빌더로 이동
      localStorage.setItem("current-template", JSON.stringify(newTemplate));
    } else {
      // 빈 템플릿으로 시작
      createNewTemplate("새 프로젝트", "빈 템플릿으로 시작합니다");
    }

    // 빌더 페이지로 이동
    router.push("/builder");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* 헤더 */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">웹 빌더</h1>
              <span className="ml-2 text-sm text-gray-500">토이 프로젝트</span>
            </div>
            <Button
              onClick={handleStartBuilding}
              disabled={!selectedTemplate}
              className="bg-blue-600 hover:bg-blue-700"
            >
              빌더 시작하기
            </Button>
          </div>
        </div>
      </header>

      {/* 메인 컨텐츠 */}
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {defaultTemplates.map((template) => (
              <Card
                key={template.id}
                className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                  selectedTemplate?.id === template.id
                    ? "ring-2 ring-blue-500 shadow-lg"
                    : "hover:shadow-md"
                }`}
                onClick={() => handleTemplateSelect(template)}
              >
                <CardHeader>
                  <CardTitle className="text-lg">{template.name}</CardTitle>
                  <CardDescription>{template.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-gray-100 h-32 rounded-md flex items-center justify-center">
                    <span className="text-gray-500 text-sm">
                      {template.elements.length}개 요소
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* 빈 템플릿 옵션 */}
        <div className="text-center">
          <Card
            className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
              selectedTemplate === null
                ? "ring-2 ring-blue-500 shadow-lg"
                : "hover:shadow-md"
            }`}
            onClick={() => setSelectedTemplate(null)}
          >
            <CardHeader>
              <CardTitle className="text-lg">빈 템플릿</CardTitle>
              <CardDescription>처음부터 새로 만들어보세요</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-100 h-32 rounded-md flex items-center justify-center">
                <span className="text-gray-500 text-sm">빈 캔버스</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 기능 소개 */}
        <div className="mt-16">
          <h3 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
            주요 기능
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎨</span>
              </div>
              <h4 className="text-lg font-semibold mb-2">직관적인 편집</h4>
              <p className="text-gray-600">
                텍스트, 이미지, 버튼 등을 쉽게 편집하고 스타일을 변경할 수
                있습니다.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🖱️</span>
              </div>
              <h4 className="text-lg font-semibold mb-2">드래그 앤 드롭</h4>
              <p className="text-gray-600">
                요소를 자유롭게 드래그하여 원하는 위치에 배치할 수 있습니다.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💾</span>
              </div>
              <h4 className="text-lg font-semibold mb-2">자동 저장</h4>
              <p className="text-gray-600">
                작업 내용이 자동으로 저장되어 언제든지 이어서 작업할 수
                있습니다.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
