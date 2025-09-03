"use client";

import { Template } from "@/shared/types";
import { TemplateCard } from "@/features/template-selection";

interface TemplateGridProps {
  templates: Template[];
  selectedTemplate: Template | null;
  onSelectTemplate: (template: Template | null) => void;
}

export function TemplateGrid({
  templates,
  selectedTemplate,
  onSelectTemplate,
}: TemplateGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {templates.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          isSelected={selectedTemplate?.id === template.id}
          onSelect={onSelectTemplate}
        />
      ))}
    </div>
  );
}
