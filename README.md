# 이래가꼬 Frontend

> 토덕이와 함께하는 정부 지원사업 안내 챗봇 🦆

## ✨ Features

- ⚛️ React 18 + TypeScript
- ⚡ Vite (초고속 빌드)
- 🎨 TailwindCSS (프리미엄 UI)
- 🎭 Framer Motion (부드러운 애니메이션)
- 🔥 React Query (서버 상태 관리)
- 🎯 Lucide Icons (아이콘)
- 📱 완전 반응형 디자인

## 🚀 Quick Start

### 1. 의존성 설치

```bash
cd frontend
npm install
```

### 2. 개발 서버 시작

```bash
npm run dev
```

브라우저에서 http://localhost:5173 접속

### 3. 백엔드 연동

백엔드 서버가 http://localhost:8000 에서 실행 중이어야 합니다.

```bash
# backend 디렉토리에서
uv run uvicorn app.main:app --reload
```

## 📦 Scripts

```bash
npm run dev       # 개발 서버 시작
npm run build     # 프로덕션 빌드
npm run preview   # 빌드 결과 미리보기
npm run lint      # ESLint 실행
```

## 🎨 디자인 시스템

### 컬러 팔레트

- **Primary**: 블루 계열 (정부 신뢰감)
- **Secondary**: 하늘색 (친근함)
- **Accent**: 오렌지 (활기)
- **Gradient**: 블루→오렌지 (역동성)

### 토덕이 캐릭터

김해시 공식 캐릭터 토덕이를 UI 전반에 활용:
- 환영 화면 애니메이션
- 헤더 로고
- 메시지 프로필 아이콘

## 🏗️ 프로젝트 구조

```
frontend/
├── src/
│   ├── components/      # React 컴포넌트
│   │   ├── Header.tsx
│   │   ├── ChatInterface.tsx
│   │   └── MessageBubble.tsx
│   ├── api/             # API 클라이언트
│   │   └── client.ts
│   ├── types/           # TypeScript 타입
│   │   └── index.ts
│   ├── App.tsx          # 메인 앱
│   ├── main.tsx         # 엔트리 포인트
│   └── index.css        # 글로벌 스타일
├── public/
│   └── toduck-e.png     # 토덕이 이미지
├── index.html
├── vite.config.ts
├── tailwind.config.js
└── package.json
```

## 🎯 핵심 기능

### 1. 실시간 채팅 인터페이스
- 사용자 메시지 & 토덕이 응답
- 타이핑 인디케이터
- 자동 스크롤

### 2. 문서 출처 표시
- RAG 검색된 문서 소스
- 참고 문서 미리보기
- 투명한 정보 출처

### 3. 반응형 디자인
- 모바일, 태블릿, 데스크톱
- 터치 친화적 UI
- 접근성 고려

### 4. 부드러운 애니메이션
- Framer Motion 활용
- 페이드 인/아웃
- 슬라이드 효과
- 토덕이 바운스 애니메이션

## 🔧 환경 변수

`.env` 파일에서 설정:

```
VITE_API_URL=http://localhost:8000
```

## 📱 UX 특징

### 사용자 중심 설계
- 직관적인 대화형 인터페이스
- 명확한 시각적 피드백
- 빠른 응답 시간
- 친근한 톤 앤 매너

### 접근성
- 시맨틱 HTML
- 키보드 네비게이션
- 명확한 포커스 스타일
- 충분한 색상 대비

## 🎨 UI 컴포넌트

### Header
- 고정 상단 헤더
- 토덕이 로고
- 온라인 상태 표시

### Welcome Screen
- 토덕이 애니메이션
- 그라디언트 타이틀
- CTA 버튼

### ChatInterface
- 메시지 목록
- 입력창
- 전송 버튼
- 로딩 인디케이터

### MessageBubble
- 사용자/토덕이 구분
- 타임스탬프
- 참고 문서 링크

## 🚀 최적화

- Vite의 HMR (Hot Module Replacement)
- 코드 스플리팅
- 이미지 최적화
- React Query 캐싱
- CSS Purge (TailwindCSS)

## 🛠️ 개발 가이드

### 새로운 컴포넌트 추가

```tsx
// src/components/NewComponent.tsx
import { motion } from 'framer-motion'

export default function NewComponent() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="..."
    >
      {/* 내용 */}
    </motion.div>
  )
}
```

### API 호출 추가

```tsx
// src/api/client.ts에 추가
export const chatAPI = {
  newEndpoint: async () => {
    const { data } = await apiClient.get('/new-endpoint')
    return data
  },
}
```

## 📚 기술 스택 상세

- **React 18**: 최신 React 기능 (Concurrent, Suspense)
- **TypeScript**: 타입 안전성
- **Vite**: 번개같이 빠른 빌드
- **TailwindCSS**: Utility-first CSS
- **Framer Motion**: 프로덕션급 애니메이션
- **React Query**: 서버 상태 관리
- **Axios**: HTTP 클라이언트
- **Lucide React**: 아이콘 라이브러리

## 🎉 완성!

프리미엄급 챗봇 UI가 준비되었습니다!

```bash
npm install && npm run dev
```

백엔드와 함께 실행하면 완전한 이래가꼬 챗봇을 경험할 수 있습니다! 🚀
