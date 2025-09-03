"use client";

export function FeatureShowcase() {
  const features = [
    {
      icon: "🎨",
      title: "직관적인 편집",
      description:
        "텍스트, 이미지, 버튼 등을 쉽게 편집하고 스타일을 변경할 수 있습니다.",
      bgColor: "bg-blue-100",
    },
    {
      icon: "🖱️",
      title: "드래그 앤 드롭",
      description:
        "요소를 자유롭게 드래그하여 원하는 위치에 배치할 수 있습니다.",
      bgColor: "bg-green-100",
    },
    {
      icon: "💾",
      title: "자동 저장",
      description:
        "작업 내용이 자동으로 저장되어 언제든지 이어서 작업할 수 있습니다.",
      bgColor: "bg-purple-100",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {features.map((feature, index) => (
        <div key={index} className="text-center">
          <div
            className={`${feature.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}
          >
            <span className="text-2xl">{feature.icon}</span>
          </div>
          <h4 className="text-lg font-semibold mb-2">{feature.title}</h4>
          <p className="text-gray-600">{feature.description}</p>
        </div>
      ))}
    </div>
  );
}
