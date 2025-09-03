import {
  Template,
  TextElement,
  ImageElement,
  ButtonElement,
  ContainerElement,
} from "@/shared/types/builder";

// 기본 템플릿 생성 함수들
export function createLandingPageTemplate(): Template {
  return {
    id: "landing-page-template",
    name: "랜딩 페이지",
    description: "제품이나 서비스를 소개하는 랜딩 페이지 템플릿",
    elements: [
      {
        id: "hero-section",
        type: "container",
        style: {
          width: "100%",
          height: "500px",
          backgroundColor: "#f8fafc",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 20px",
        },
        children: [
          {
            id: "hero-title",
            type: "text",
            content: "혁신적인 솔루션을 만나보세요",
            tag: "h1",
            style: {
              fontSize: "48px",
              fontWeight: "bold",
              color: "#1e293b",
              textAlign: "center",
              marginBottom: "20px",
            },
            gridSpan: {
              columnSpan: 1,
              rowSpan: 1,
            },
          } as TextElement,
          {
            id: "hero-subtitle",
            type: "text",
            content: "당신의 비즈니스를 다음 단계로 이끌어줄 강력한 도구",
            tag: "p",
            style: {
              fontSize: "20px",
              color: "#64748b",
              textAlign: "center",
              marginBottom: "40px",
            },
          } as TextElement,
          {
            id: "cta-button",
            type: "button",
            content: "지금 시작하기",
            style: {
              backgroundColor: "#3b82f6",
              color: "white",
              padding: "16px 32px",
              borderRadius: "8px",
              fontSize: "18px",
              fontWeight: "600",
              border: "none",
              cursor: "pointer",
            },
          } as ButtonElement,
        ],
      } as ContainerElement,
      {
        id: "features-section",
        type: "container",
        style: {
          width: "100%",
          padding: "80px 20px",
          backgroundColor: "white",
        },
        children: [
          {
            id: "features-title",
            type: "text",
            content: "주요 기능",
            tag: "h2",
            style: {
              fontSize: "36px",
              fontWeight: "bold",
              color: "#1e293b",
              textAlign: "center",
              marginBottom: "60px",
            },
          } as TextElement,
        ],
      } as ContainerElement,
    ],
    metadata: {
      createdAt: new Date(),
      updatedAt: new Date(),
      version: "1.0.0",
    },
  };
}

export function createBlogPostTemplate(): Template {
  return {
    id: "blog-post-template",
    name: "블로그 포스트",
    description: "블로그 글을 위한 깔끔한 템플릿",
    elements: [
      {
        id: "blog-header",
        type: "container",
        style: {
          width: "100%",
          maxWidth: "800px",
          margin: "0 auto",
          padding: "40px 20px",
        },
        children: [
          {
            id: "blog-title",
            type: "text",
            content: "블로그 포스트 제목",
            tag: "h1",
            style: {
              fontSize: "42px",
              fontWeight: "bold",
              color: "#1e293b",
              marginBottom: "20px",
              lineHeight: "1.2",
            },
          } as TextElement,
          {
            id: "blog-meta",
            type: "text",
            content: "작성일: 2024년 1월 1일 | 작성자: 홍길동",
            tag: "p",
            style: {
              fontSize: "16px",
              color: "#64748b",
              marginBottom: "40px",
            },
          } as TextElement,
        ],
      } as ContainerElement,
      {
        id: "blog-content",
        type: "container",
        style: {
          width: "100%",
          maxWidth: "800px",
          margin: "0 auto",
          padding: "0 20px 40px",
        },
        children: [
          {
            id: "blog-intro",
            type: "text",
            content:
              "이곳에 블로그 포스트의 소개 내용을 작성하세요. 독자의 관심을 끌 수 있는 흥미로운 내용으로 시작해보세요.",
            tag: "p",
            style: {
              fontSize: "18px",
              color: "#374151",
              lineHeight: "1.7",
              marginBottom: "30px",
            },
          } as TextElement,
          {
            id: "blog-section-title",
            type: "text",
            content: "섹션 제목",
            tag: "h2",
            style: {
              fontSize: "28px",
              fontWeight: "bold",
              color: "#1e293b",
              marginBottom: "20px",
              marginTop: "40px",
            },
          } as TextElement,
          {
            id: "blog-paragraph",
            type: "text",
            content:
              "여기에 본문 내용을 작성하세요. 여러 문단으로 나누어 가독성을 높이세요.",
            tag: "p",
            style: {
              fontSize: "16px",
              color: "#374151",
              lineHeight: "1.7",
              marginBottom: "20px",
            },
          } as TextElement,
        ],
      } as ContainerElement,
    ],
    metadata: {
      createdAt: new Date(),
      updatedAt: new Date(),
      version: "1.0.0",
    },
  };
}

export function createProductShowcaseTemplate(): Template {
  return {
    id: "product-showcase-template",
    name: "제품 소개",
    description: "제품을 효과적으로 소개하는 템플릿",
    elements: [
      {
        id: "product-hero",
        type: "container",
        style: {
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 20px",
          backgroundColor: "#f8fafc",
        },
        children: [
          {
            id: "product-image",
            type: "image",
            src: "/placeholder-product.jpg",
            alt: "제품 이미지",
            style: {
              width: "400px",
              height: "300px",
              objectFit: "cover",
              borderRadius: "12px",
              marginRight: "60px",
            },
          } as ImageElement,
          {
            id: "product-info",
            type: "container",
            style: {
              maxWidth: "500px",
            },
            children: [
              {
                id: "product-name",
                type: "text",
                content: "혁신적인 제품명",
                tag: "h1",
                style: {
                  fontSize: "36px",
                  fontWeight: "bold",
                  color: "#1e293b",
                  marginBottom: "20px",
                },
              } as TextElement,
              {
                id: "product-description",
                type: "text",
                content:
                  "이 제품의 주요 특징과 장점을 간단명료하게 설명하세요. 고객이 왜 이 제품을 선택해야 하는지 알려주세요.",
                tag: "p",
                style: {
                  fontSize: "18px",
                  color: "#64748b",
                  lineHeight: "1.6",
                  marginBottom: "30px",
                },
              } as TextElement,
              {
                id: "product-price",
                type: "text",
                content: "₩99,000",
                tag: "h3",
                style: {
                  fontSize: "28px",
                  fontWeight: "bold",
                  color: "#dc2626",
                  marginBottom: "30px",
                },
              } as TextElement,
              {
                id: "buy-button",
                type: "button",
                content: "지금 구매하기",
                style: {
                  backgroundColor: "#dc2626",
                  color: "white",
                  padding: "16px 32px",
                  borderRadius: "8px",
                  fontSize: "18px",
                  fontWeight: "600",
                  border: "none",
                  cursor: "pointer",
                },
              } as ButtonElement,
            ],
          } as ContainerElement,
        ],
      } as ContainerElement,
      {
        id: "product-features",
        type: "container",
        style: {
          width: "100%",
          padding: "80px 20px",
          backgroundColor: "white",
        },
        children: [
          {
            id: "features-title",
            type: "text",
            content: "제품 특징",
            tag: "h2",
            style: {
              fontSize: "32px",
              fontWeight: "bold",
              color: "#1e293b",
              textAlign: "center",
              marginBottom: "60px",
            },
          } as TextElement,
        ],
      } as ContainerElement,
    ],
    metadata: {
      createdAt: new Date(),
      updatedAt: new Date(),
      version: "1.0.0",
    },
  };
}

// 모든 기본 템플릿 목록
export const defaultTemplates: Template[] = [
  createLandingPageTemplate(),
  createBlogPostTemplate(),
  createProductShowcaseTemplate(),
];

// 템플릿 ID로 템플릿 찾기
export function getTemplateById(id: string): Template | undefined {
  return defaultTemplates.find((template) => template.id === id);
}
