"use client";

import { useState } from "react";
import { Button } from "@/shared/ui";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";

interface GridLayoutSettings {
  columns: number;
  rows: number;
  gap: number;
  autoFit: boolean;
}

interface GridLayoutPanelProps {
  settings: GridLayoutSettings;
  onSettingsChange: (settings: GridLayoutSettings) => void;
}

export function GridLayoutPanel({
  settings,
  onSettingsChange,
}: GridLayoutPanelProps) {
  const [localSettings, setLocalSettings] =
    useState<GridLayoutSettings>(settings);

  const handleApply = () => {
    onSettingsChange(localSettings);
  };

  const handleReset = () => {
    const defaultSettings: GridLayoutSettings = {
      columns: 12,
      rows: 8,
      gap: 16,
      autoFit: true,
    };
    setLocalSettings(defaultSettings);
    onSettingsChange(defaultSettings);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg">그리드 레이아웃 설정</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 그리드 컬럼 수 */}
        <div className="space-y-2">
          <label className="text-sm font-medium">컬럼 수</label>
          <Input
            type="number"
            min="1"
            max="24"
            value={localSettings.columns}
            onChange={(e) => {
              const value = parseInt(e.target.value) || 1;
              setLocalSettings((prev) => ({
                ...prev,
                columns: value,
              }));
            }}
          />
        </div>

        {/* 그리드 행 수 */}
        <div className="space-y-2">
          <label className="text-sm font-medium">행 수</label>
          <Input
            type="number"
            min="1"
            max="20"
            value={localSettings.rows}
            onChange={(e) => {
              const value = parseInt(e.target.value) || 1;
              setLocalSettings((prev) => ({
                ...prev,
                rows: value,
              }));
            }}
          />
        </div>

        {/* 그리드 간격 */}
        <div className="space-y-2">
          <label className="text-sm font-medium">간격 (px)</label>
          <Input
            type="number"
            min="0"
            max="50"
            value={localSettings.gap}
            onChange={(e) => {
              const value = parseInt(e.target.value) || 0;
              setLocalSettings((prev) => ({
                ...prev,
                gap: value,
              }));
            }}
          />
        </div>

        {/* 자동 맞춤 옵션 */}
        <div className="space-y-2">
          <label className="text-sm font-medium">자동 맞춤</label>
          <Select
            value={localSettings.autoFit ? "true" : "false"}
            onValueChange={(value) =>
              setLocalSettings((prev) => ({
                ...prev,
                autoFit: value === "true",
              }))
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="true">켜기</SelectItem>
              <SelectItem value="false">끄기</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* 미리보기 */}
        <div className="space-y-2">
          <label className="text-sm font-medium">미리보기</label>
          <div
            className="border border-gray-200 rounded p-4 bg-gray-50"
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${localSettings.columns}, 1fr)`,
              gridTemplateRows: `repeat(${localSettings.rows}, 20px)`,
              gap: `${localSettings.gap}px`,
            }}
          >
            {Array.from({
              length: localSettings.columns * localSettings.rows,
            }).map((_, index) => (
              <div
                key={index}
                className="bg-blue-100 border border-blue-200 rounded-sm"
                style={{ minHeight: "20px" }}
              />
            ))}
          </div>
        </div>

        {/* 버튼들 */}
        <div className="flex gap-2 pt-4">
          <Button onClick={handleApply} className="flex-1">
            적용
          </Button>
          <Button variant="outline" onClick={handleReset}>
            초기화
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
