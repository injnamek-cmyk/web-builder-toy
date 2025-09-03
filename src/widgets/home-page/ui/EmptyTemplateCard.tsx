"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui";

interface EmptyTemplateCardProps {
  isSelected: boolean;
  onSelect: () => void;
}

export function EmptyTemplateCard({
  isSelected,
  onSelect,
}: EmptyTemplateCardProps) {
  return (
    <Card
      className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
        isSelected ? "ring-2 ring-blue-500 shadow-lg" : "hover:shadow-md"
      }`}
      onClick={onSelect}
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
  );
}
