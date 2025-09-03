"use client";

import { Card, CardContent, CardHeader, CardTitle, Button } from "@/shared/ui";

interface ElementSidebarProps {
  onAddElement: (type: "text" | "image" | "button" | "container") => void;
}

export function ElementSidebar({ onAddElement }: ElementSidebarProps) {
  return (
    <div className="w-80 bg-white border-r border-gray-200 p-4 overflow-y-auto">
      <div className="space-y-4">
        {/* 요소 추가 */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">요소 추가</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddElement("text")}
            >
              📝 텍스트
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddElement("image")}
            >
              🖼️ 이미지
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddElement("button")}
            >
              🔘 버튼
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => onAddElement("container")}
            >
              📦 컨테이너
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
