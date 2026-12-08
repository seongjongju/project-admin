# 프로젝트 기록장

작업한 프로젝트를 기록하고 포트폴리오에 쓸 내용을 정리하는 개인용 관리자 웹앱입니다.  
Next.js(App Router) + Supabase(Auth/Postgres/Storage) 기반으로 동작합니다.

## 주요 기능

- 이메일/비밀번호 로그인 (Supabase Auth)
- 프로젝트 등록/수정/삭제 (회사/개인, 상태, 기간, 메모, 링크, 종류)
- 스택 선택/추가 (대소문자 무시 중복 방지)
- 첨부 파일 업로드/다운로드/삭제 (Supabase Storage)
- 대시보드 달력 일정 관리
- 프로젝트 상세의 트러블슈팅/배운점 기록

## 시작 전에 확인

- 이 프로젝트는 **로그인한 사용자 본인 데이터만** 보도록 Supabase RLS를 전제로 합니다.
- `.env.local`의 실제 키, 개인 계정 정보, `service_role` 키는 커밋/공유하면 안 됩니다.
- 앱 로그인 계정은 **Supabase 대시보드(Authentication)에서 직접 이메일/비밀번호 사용자를 생성**해야 합니다. (SQL로 비밀번호를 임의 저장하지 마세요.)

## 요구 환경

- Node.js / npm
- Supabase 프로젝트 (Auth + Postgres + Storage)

> 참고: 현재 `package.json` 기준으로 일부 `@supabase/*` 패키지는 Node 22+를 권장합니다. Node 20에서도 설치/빌드는 가능할 수 있지만, 엔진 경고가 나올 수 있습니다.

## 1) 설치

```bash
npm install
```

## 2) 환경 변수 설정

`.env.local.example`을 참고해 프로젝트 루트에 `.env.local`을 만들고 값을 채웁니다.

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
```

- `NEXT_PUBLIC_SUPABASE_URL`: Supabase 프로젝트 URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: Supabase Publishable(anon) 키
- **`service_role` 키는 넣지 마세요.** 브라우저에 노출되는 `NEXT_PUBLIC_*` 환경변수에도 넣으면 안 됩니다.

## 3) Supabase 설정

Supabase SQL Editor에서 아래 SQL을 실행합니다.

1. `supabase/schema.sql` (기본 테이블/RLS/Storage 정책 포함)
2. 필요한 경우 `supabase/migration_*.sql` 파일들(프로젝트 변경 이력에 맞는 마이그레이션)

### 첨부 파일(스토리지) 관련

- 첨부 파일은 비공개 Storage 버킷 `project-files`를 사용합니다.
- 메타데이터는 `project_files` 테이블에 저장됩니다.
- 첨부 파일 기능이 동작하지 않으면 `supabase/migration_2026-11-26_project_files.sql` 적용 여부를 확인하세요.

## 4) 로그인 계정 생성 (필수)

이 앱에는 회원가입 화면이 없습니다.  
**Supabase 대시보드 > Authentication > Users**에서 직접 사용자를 생성한 뒤 로그인하세요.

- Email / Password 방식으로 사용자 생성
- 생성한 이메일/비밀번호로 `/login`에서 로그인

### 테스트 계정 (공개용 예시)

데모 확인용으로 아래 계정을 사용할 수 있습니다. (해당 계정이 Supabase Auth에 실제로 생성되어 있어야 합니다.)

- 이메일: `demo@example.com`
- 비밀번호: `demo123`

> 주의: 위 값은 데모용 예시입니다. 실제 운영/개인 기록용 계정은 별도로 생성하고, 비밀번호를 코드/문서/커밋에 재사용하지 마세요.

## 5) 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`을 엽니다.

## 기타 명령어

```bash
npm run lint   # 린트
npm run test   # 테스트 (jest)
npm run build  # 배포 전 빌드 확인
```

## 배포 (Vercel)

1. Vercel에 프로젝트를 연결합니다.
2. Environment Variables에 `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`를 등록합니다.
3. 배포 후 Supabase Auth의 Redirect/URL 설정이 필요한 경우 프로젝트 도메인에 맞게 확인합니다.

## 주의 사항 (보안/데이터)

- `service_role` 키는 서버 전용 비밀키입니다. 이 프로젝트의 클라이언트 코드/`NEXT_PUBLIC_*`/Git에 넣지 마세요.
- RLS 정책이 없거나 잘못되면 다른 사용자 데이터가 노출될 수 있습니다. SQL 적용 후 정책을 확인하세요.
- `.env.local`은 로컬 전용 파일로 유지하고 공유하지 마세요.
- 테스트 계정은 공개될 수 있으므로 개인 정보/실제 작업 기록을 넣지 마세요.

## 폴더 참고

- `src/app/` : 페이지/레이아웃(App Router)
- `src/components/` : UI 및 기능 컴포넌트
- `src/lib/` : Supabase/데이터 접근 로직
- `supabase/` : 스키마/마이그레이션/시드 SQL
- `AGENTS.md` : 에이전트 작업 규칙/프로젝트 가이드
- `기능정의서.md` : 기능 기준 문서
- `WORK_LOG.md` : 작업 기록

## 에이전트 작업

이 프로젝트는 OpenCode 환경에서 AI 에이전트로 작업한 프로젝트입니다.

- 사용 에이전트: OpenCode (코딩 에이전트)
- 사용 스킬(프로젝트): `frontend-design` (`.agents/skills/frontend-design`)
- 작업 방식 참고: `AGENTS.md`, `WORK_LOG.md`
