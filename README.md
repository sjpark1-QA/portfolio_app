# 개인 포트폴리오 1페이지 웹사이트 기능 명세서

## 1. 개요
- 목적: 개인 QA 엔지니어 포트폴리오 소개
- 형태: Single Page Application (SPA)
- 컨셉: 모던하고 전문적인 디자인
- 대상 사용자: 채용 담당자, 기술 리더

---

## 2. 전체 구조 (섹션 구성)

1. Header (네비게이션)
2. Hero (인트로)
3. About Me
4. Skills
5. Experience
6. Projects
7. QA Expertise
8. Contact
9. Footer

---

## 3. 기능 명세

### 3.1 Header (네비게이션)
기능
- 상단 고정 네비게이션 (Sticky Header)
- 메뉴 클릭 시 해당 섹션으로 스크롤 이동
- 현재 위치 섹션 Active 표시

요구사항
- 모바일 화면에서 햄버거 메뉴 제공
- 스크롤 시 헤더 스타일 변경

---

### 3.2 Hero (인트로 영역)
구성
- 이름
- 직무
- 한 줄 소개

기능
- "경력 보기" 버튼 → Experience 섹션 이동
- "이력서 다운로드" 버튼 → PDF 다운로드

---

### 3.3 About Me
구성
- 간단한 자기소개
- 핵심 키워드 3~5개 강조

요구사항
- 텍스트 중심 구성
- 가독성 중심 UI

---

### 3.4 Skills
구성
- QA 관련 기술 스택

예시
- Functional Testing
- API Testing
- Performance Testing
- Automation Testing

기능
- 기술 스택 리스트 표시
- 스킬 레벨 시각화 (Progress Bar 또는 Tag)

---

### 3.5 Experience
구성
- 회사명
- 근무 기간
- 담당 역할
- 주요 성과

기능
- 경력 타임라인 형태 표시
- 항목 클릭 시 상세 내용 확장

---

### 3.6 Projects
구성
- 프로젝트명
- 프로젝트 설명
- 담당 역할
- 사용 기술
- 주요 성과

기능
- 카드 형태 UI
- 클릭 시 상세 정보 표시

---

### 3.7 QA Expertise
구성
- QA 전문 역량 강조

예시
- 테스트 전략 수립
- 자동화 테스트 구축
- 장애 분석 및 재현

기능
- 카드 형태로 핵심 역량 표시

---

### 3.8 Contact
구성
- 이메일
- GitHub
- 기술 블로그 또는 포트폴리오 링크

기능
- 링크 클릭 시 외부 페이지 이동
- 이메일 복사 기능 제공

---

### 3.9 Footer
구성
- 저작권 표시
- SNS 또는 GitHub 링크

---

## 4. UI/UX 요구사항
- 모던하고 깔끔한 디자인
- 카드 기반 레이아웃
- 일관된 간격 및 정렬 유지

권장 스타일
- Primary Color: Dark / Navy
- Accent Color: Blue 계열
- Font: Pretendard 또는 Noto Sans

---

## 5. 반응형 요구사항
- Desktop: 전체 레이아웃 표시
- Tablet: 2열 구조
- Mobile: 1열 스택 구조

---

## 6. 성능 요구사항
- 초기 로딩 시간 3초 이내
- 이미지 Lazy Loading 적용
- Lighthouse 성능 점수 80 이상

---

## 7. 테스트 항목

기능 테스트
- 네비게이션 이동 정상 동작
- 버튼 클릭 이벤트 정상 동작
- 외부 링크 연결 확인

UI 테스트
- 해상도별 레이아웃 정상 표시
- 폰트 및 UI 간격 일관성 확인

브라우저 호환성
- Chrome
- Edge
- Safari

성능 테스트
- 초기 로딩 속도
- 이미지 로딩 지연 여부 확인

---

## 8. 기술 스택 (권장)

Frontend
- React 또는 Next.js

스타일
- Tailwind CSS

배포
- Vercel 또는 Netlify

---

## 9. 산출물
- 포트폴리오 웹사이트 URL
- GitHub 소스 코드
- PDF 이력서 다운로드 파일