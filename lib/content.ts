export const site = {
  name: "박성진",
  role: "QA 엔지니어",
  tagline: "품질을 설계하고, 리스크를 데이터로 설명합니다.",
  heroIntro:
    "기능·API·성능·자동화 테스트를 아우르며, 릴리스 전 품질 게이트를 설계하고 개선해 온 QA 엔지니어입니다.",
  copyright: "© 2026 박성진. All rights reserved.",
  resumePath: "/resume.pdf",
} as const;

export const navItems = [
  { id: "hero", label: "홈" },
  { id: "about", label: "소개" },
  { id: "skills", label: "스킬" },
  { id: "experience", label: "경력" },
  { id: "projects", label: "프로젝트" },
  { id: "qa", label: "QA 전문성" },
  { id: "contact", label: "연락" },
] as const;

export const about = {
  paragraphs: [
    "백엔드·프론트·모바일을 가로지르는 E2E 관점에서 테스트 범위를 정의하고, 자동화와 수동 테스트의 균형을 맞춥니다.",
    "장애 재현·근본 원인 분석·재발 방지 대책까지 이어지는 품질 이슈 트래킹에 익숙합니다.",
  ],
  keywords: ["테스트 전략", "API 테스트", "자동화", "성능·부하", "협업·문서화"],
} as const;

export const skills: { name: string; level: number; note?: string }[] = [
  { name: "Functional / E2E Testing", level: 92 },
  { name: "API Testing", level: 88 },
  { name: "Performance Testing", level: 72 },
  { name: "Test Automation", level: 85, note: "Playwright, REST" },
];

export type ExperienceItem = {
  company: string;
  period: string;
  role: string;
  highlights: string[];
  detail: string;
};

export const experiences: ExperienceItem[] = [
  {
    company: "테크코어",
    period: "2022.03 — 현재",
    role: "시니어 QA 엔지니어",
    highlights: [
      "마이크로서비스 간 계약 테스트 체계 도입",
      "릴리스 회귀 자동화 커버리지 40% 향상",
    ],
    detail:
      "릴리스 트레인에 맞춘 회귀 전략 수립, 스테이징·프로덕션 모니터링 기반 품질 지표 정의. 스쿼드와 협업해 테스트 피라미드 개선 및 장애 포스트모템 프로세스 정착.",
  },
  {
    company: "스타트업랩",
    period: "2019.06 — 2022.02",
    role: "QA 엔지니어",
    highlights: ["모바일·웹 크로스 브라우저 테스트 표준화", "Jira 기반 결함 워크플로 정리"],
    detail:
      "애자일 스프린트 내 QA 산출물 템플릿화, 스모크·회귀 체크리스트 운영. API 스펙(OpenAPI) 기반 테스트 케이스 설계.",
  },
];

export type ProjectItem = {
  title: string;
  description: string;
  role: string;
  stack: string[];
  outcome: string;
  detail: string;
};

export const projects: ProjectItem[] = [
  {
    title: "결제 정합성 검증 프레임워크",
    description: "PG 연동 구간의 시나리오·부하·장애 시뮬레이션을 통합한 검증 레이어.",
    role: "테스트 설계·자동화 시나리오 구축",
    stack: ["REST", "k6", "Playwright"],
    outcome: "결제 관련 P1 이슈 사전 차단율 개선",
    detail:
      "멱등성·타임아웃·재시도 정책을 반영한 시나리오를 정의하고, 스테이징에서 프로덕션 유사 트래픽으로 검증. 리포트를 스쿼드 리뷰에 포함.",
  },
  {
    title: "회귀 테스트 자동화 파이프라인",
    description: "CI에 연결된 E2E 스위트와 실패 분석 리포트.",
    role: "파이프라인·플레이키 대응",
    stack: ["GitHub Actions", "Playwright", "Slack"],
    outcome: "주요 플로우 회귀 시간 단축",
    detail:
      "플레이키 케이스 분리·재시도 정책·스크린샷·트레이스 아티팩트 보관. 실패 시 담당자 멘션.",
  },
];

export const qaExpertise = [
  {
    title: "테스트 전략 수립",
    body: "릴리스 단위로 위험 기반 우선순위와 회귀 범위를 정하고, 품질 게이트를 명문화합니다.",
  },
  {
    title: "자동화 테스트 구축",
    body: "API·UI 레이어에 맞는 도구를 선택하고, 유지보수 가능한 페이지 오브젝트·픽스처 구조를 유지합니다.",
  },
  {
    title: "장애 분석 및 재현",
    body: "로그·트레이스·재현 스텝을 문서화해 재발 방지 액션 아이템까지 연결합니다.",
  },
] as const;

export const contact = {
  email: "portfolio@example.com",
  github: "https://github.com/",
  blog: "https://example.com/blog",
} as const;
