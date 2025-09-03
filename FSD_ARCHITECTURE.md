# FSD (Feature-Sliced Design) 아키텍처

이 프로젝트는 FSD(Feature-Sliced Design) 아키텍처를 따릅니다. FSD는 확장 가능하고 유지보수가 용이한 프론트엔드 애플리케이션을 위한 아키텍처 방법론입니다.

## 📁 디렉토리 구조

```
src/
├── app/                    # 애플리케이션 레이어 (Next.js App Router)
│   ├── providers/         # 전역 프로바이더
│   ├── layout/           # 레이아웃 컴포넌트
│   ├── page.tsx          # 홈 페이지 라우트
│   ├── builder/          # 빌더 페이지 라우트
│   └── index.ts
├── views/                 # 뷰 레이어 (FSD Pages)
│   ├── home/             # 홈 페이지 컴포넌트
│   ├── builder/          # 빌더 페이지 컴포넌트
│   └── index.ts
├── widgets/               # 위젯 레이어
│   ├── builder-page/     # 빌더 페이지 위젯들
│   ├── home-page/        # 홈 페이지 위젯들
│   └── index.ts
├── features/              # 기능 레이어
│   ├── template-selection/ # 템플릿 선택 기능
│   ├── element-editing/   # 요소 편집 기능
│   ├── history/          # 히스토리 관리 기능
│   └── index.ts
├── entities/              # 엔티티 레이어
│   ├── builder/          # 빌더 엔티티
│   ├── template/         # 템플릿 엔티티
│   └── index.ts
└── shared/                # 공유 레이어
    ├── ui/               # UI 컴포넌트
    ├── lib/              # 유틸리티 함수
    ├── types/            # 타입 정의
    └── index.ts
```

## 🏗️ 레이어 설명

### 1. **App Layer** (`src/app/`)

- 애플리케이션의 최상위 설정과 프로바이더
- 전역 상태 관리, 라우팅 설정
- 레이아웃 컴포넌트

### 2. **Views Layer** (`src/views/`)

- 완성된 페이지 컴포넌트
- App Router의 page.tsx에서 import되는 컴포넌트
- 위젯들을 조합하여 페이지 구성

### 3. **Widgets Layer** (`src/widgets/`)

- 여러 기능을 조합한 완성된 UI 블록
- 페이지의 주요 섹션을 담당
- 독립적으로 동작할 수 있는 복합 컴포넌트

### 4. **Features Layer** (`src/features/`)

- 사용자와의 상호작용을 담당하는 기능들
- 비즈니스 로직과 UI가 결합된 기능 단위
- 재사용 가능한 기능 모듈

### 5. **Entities Layer** (`src/entities/`)

- 비즈니스 로직의 핵심 도메인 모델
- 데이터 구조와 비즈니스 규칙
- 도메인별로 분리된 엔티티

### 6. **Shared Layer** (`src/shared/`)

- 애플리케이션 전반에서 공유되는 코드
- UI 컴포넌트, 유틸리티, 타입 정의
- 가장 낮은 레벨의 재사용 가능한 코드

## 🔄 의존성 규칙

FSD의 핵심 원칙은 **단방향 의존성**입니다:

```
App → Views → Widgets → Features → Entities → Shared
```

- 상위 레이어는 하위 레이어를 import할 수 있음
- 하위 레이어는 상위 레이어를 import할 수 없음
- 같은 레이어 내에서는 서로 import 가능

## 📦 각 레이어의 역할

### **Builder Entity** (`src/entities/builder/`)

- 빌더의 핵심 비즈니스 로직
- 요소 생성, 업데이트, 삭제 로직
- 빌더 상태 관리

### **Template Entity** (`src/entities/template/`)

- 템플릿 관련 비즈니스 로직
- 템플릿 저장/로드 기능
- 템플릿 메타데이터 관리

### **Template Selection Feature** (`src/features/template-selection/`)

- 템플릿 선택 UI와 로직
- 템플릿 카드 컴포넌트
- 선택 상태 관리

### **Element Editing Feature** (`src/features/element-editing/`)

- 요소 편집 관련 기능
- 요소 렌더러, 속성 패널
- 요소 추가/수정/삭제 로직

### **History Feature** (`src/features/history/`)

- 실행 취소/다시 실행 기능
- 히스토리 상태 관리
- 변경 이력 추적

### **Builder Page Widget** (`src/widgets/builder-page/`)

- 빌더 페이지의 주요 UI 블록들
- 헤더, 사이드바, 캔버스
- 빌더 페이지 전체 레이아웃

### **Home Page Widget** (`src/widgets/home-page/`)

- 홈 페이지의 주요 UI 블록들
- 템플릿 그리드, 기능 소개
- 홈 페이지 전체 레이아웃

## 🚀 장점

1. **확장성**: 새로운 기능을 쉽게 추가할 수 있음
2. **재사용성**: 각 레이어의 컴포넌트를 다른 곳에서 재사용 가능
3. **유지보수성**: 명확한 책임 분리로 코드 수정이 용이
4. **테스트 용이성**: 각 레이어를 독립적으로 테스트 가능
5. **팀 협업**: 명확한 구조로 팀원들이 쉽게 이해하고 작업 가능

## 📝 사용 예시

```typescript
// ✅ 올바른 import (상위 → 하위)
import { Button } from "@/shared/ui";
import { BuilderElement } from "@/shared/types";
import { findElementById } from "@/entities/builder";
import { handleAddElement } from "@/features/element-editing";

// ❌ 잘못된 import (하위 → 상위)
import { BuilderPage } from "@/views/builder"; // entities에서 views를 import하면 안됨
```

이 구조를 통해 코드의 가독성과 유지보수성을 크게 향상시킬 수 있습니다.
