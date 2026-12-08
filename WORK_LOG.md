# WORK_LOG.md

> 목적: 다른 모델이나 새 세션에서도 현재 작업 상태를 파악하고 안전하게 이어서 작업하기 위한 인수인계 기록입니다.
> 이 파일은 프로젝트 루트에 두고, 작업을 진행할 때마다 최신 상태로 갱신합니다.

## 1. 프로젝트 개요

- 프로젝트 목적: 작업한 프로젝트와 일정을 기록해 포트폴리오 자료로 쌓아 두는 개인용 관리자 웹앱
- 주요 기술 및 실행 환경: Next.js 16 App Router, TypeScript, Tailwind CSS v4, Supabase(Postgres/Auth/Storage), Jest
- 참고해야 할 프로젝트 규칙: `AGENTS.md`, `기능정의서.md`

## 2. 현재 작업 상태

- 상태: 진행 중(대시보드 프로젝트 현황 섹션 수정 반영)
- 마지막 업데이트: 2026-12-08
- 현재 작업: 메인 대시보드 하단 프로젝트 목록 섹션 명칭/필터 기준 수정
- 다음 확인 포인트: Supabase SQL 실행 환경에서 한글 파일 다운로드 파일명, 실기기 터치 동작, 대시보드 실제 데이터 표시 확인

## 3. 완료된 작업 (이번 세션 기준, 확인된 내용)

| 작업 | 변경 파일 | 결과 및 확인 내용 |
|---|---|---|
| 이미지 크게보기 팝업 추가 | `src/components/ui/Modal.tsx`, `src/components/projects/ImagePreviewModal.tsx`, `src/components/projects/FileThumb.tsx`, `src/components/projects/FileAttachField.tsx`, `src/components/projects/ProjectFiles.tsx` | 썸네일 클릭 시 다운로드 버튼 없는 크게보기 팝업 표시. 최대 960x720, 작은 화면 90vw x 70dvh, `object-fit: contain`, 원본보다 확대하지 않음 |
| 상세 첨부 다운로드 동작 정리 | `src/components/projects/ProjectFiles.tsx`, `src/lib/store.ts`, `src/lib/store.test.ts` | 새 탭 열기 제거. 파일명/다운로드 버튼이 서명 URL + `download=<원본 파일명>`으로 저장되도록 처리. `download` 쿼리는 다운로드 링크에만 붙이고 썸네일/크게보기 이미지 URL에는 붙이지 않음 |
| 목록 카드 첨부 파일 표시 | `src/components/projects/ProjectCard.tsx`, `src/components/projects/ProjectFiles.tsx` | 카드에 첨부 파일(썸네일/파일명/크기/다운로드) 표시. 삭제 버튼은 카드에 없음. 3개까지만 노출하고 4개 이상은 "첨부파일 더보기/접기" 토글 |
| 문서/정의 갱신 | `기능정의서.md`, `WORK_LOG.md` | P-04/P-12-1/P-18 및 변경 이력/작업 기록 반영 |

## 4. 주요 결정 사항

| 결정 사항 | 이유 | 관련 파일 |
|---|---|---|
| 크게보기 팝업에 다운로드 버튼 없음 | 다운로드는 상세/목록의 첨부 행에서만 제공하기로 사용자 승인 | `ImagePreviewModal.tsx`, `ProjectFiles.tsx` |
| 다운로드는 `withDownloadName()`으로 URL에 `download` 쿼리 추가 | Supabase SDK `createSignedUrl`의 download 옵션 이중 인코딩 문제를 피하고 원본 파일명을 전달하기 위해 | `src/lib/store.ts` |
| `download` 쿼리는 다운로드 링크에만 사용 | 썸네일/크게보기 이미지 요청에 `Content-Disposition: attachment` 영향이 가지 않게 하기 위해 | `src/components/projects/ProjectFiles.tsx` |
| 목록 카드는 조회 전용 | 삭제는 되돌릴 수 없는 동작이라 상세 페이지에서만 유지(사용자 승인) | `src/components/projects/ProjectCard.tsx` |
| 카드 첨부 3개 노출 + 더보기 토글 | 카드 높이를 과도하게 늘리지 않으면서 나머지 파일 접근을 유지(사용자 승인) | `src/components/projects/ProjectFiles.tsx` |

## 5. 검증 기록

| 항목 | 결과 |
|---|---|
| `npm test -- --runInBand` | 47/47 통과 |
| `npm run lint` | 오류 0건 (기존 `src/app/(admin)/Sidebar.tsx` 경고 2건 남음) |
| `npm run build` | 통과 |
| 임시 mock + Chrome CDP (크게보기/다운로드) | 18/18 통과. 다운로드 링크 원본 파일명 쿼리, `target="_blank"` 없음, 이미지 URL에 download 쿼리 없음, 크게보기 열림/닫힘, 320px 넘침 없음 확인 |
| 임시 mock + Chrome CDP (목록 카드 첨부) | 12/12 통과. 3개 노출 후 더보기/접기, 삭제 버튼 없음, 다운로드/크게보기 동작, 320px 넘침 없음 확인 |

검증용으로 임시 변경했던 `.env.local`, `src/proxy.ts`는 원본으로 복구했고 `cmp`로 동일함을 확인했다. 임시 mock 서버/Chrome 프로세스는 종료했다.

## 6. 미확인 / 남은 사항

- 실제 Supabase Storage 서명 URL 다운로드 시 한글 파일명이 브라우저에 원본 그대로 저장되는지 실환경 확인 필요.
- 아이폰/안드로이드 실기기 터치 동작(크게보기, 다운로드 버튼 탭) 미확인.
- 목록 카드가 많아지면 카드별 `listProjectFiles()` 호출 수가 늘어남. 필요 시 `project_id` 묶음 조회로 최적화 검토.
- `npm install` 시 Node 20.20.2 환경에서 `@supabase/*` 패키지의 engine 경고(`>=22`)가 출력됨(설치는 완료됨).
- 대시보드 "프로젝트 진행 현황"은 현재 `listProjects()`가 반환하는 순서를 그대로 사용함(별도 정렬 미적용). 원하는 정렬 기준이 다르면 지정 필요.

## 8. 2026-12-08 대시보드 프로젝트 현황 수정

- 변경 파일: `src/components/projects/MonthlyProjects.tsx`, `기능정의서.md`, `WORK_LOG.md`
- 변경 내용:
  - 섹션 제목 `이번 달 프로젝트` → `프로젝트 진행 현황`
  - 목록 2개로 정리: `진행예정`, `진행중` (완료 목록 제거)
  - "이번 달" 날짜 범위 필터 제거(해당 상태 프로젝트 전체 노출)
  - 정렬은 기존 목록 순서 유지(사용자 승인)
- 검증: `npm run lint` 오류 0건(기존 Sidebar 경고 2건), `npm run build` 통과. 실제 화면 데이터 표시는 이 환경에서 Supabase 실데이터로 확인하지 못함.

## 9. 2026-12-08 팝업/메모 표시 수정

- 변경 파일: `src/components/ui/Modal.tsx`, `src/app/layout.tsx`, `src/app/globals.css`, `src/components/ui/LinkifiedText.tsx`(신규), `src/components/projects/ProjectDetail.tsx`, `src/components/projects/ProjectCard.tsx`, `기능정의서.md`, `WORK_LOG.md`
- 변경 내용:
  - 기본 Modal PC 최대 너비 `min(1000px, calc(100vw-3rem))`로 확대(이미지 크게보기 wide 모달은 기존 유지, 모바일 레이아웃 유지)
  - 모바일(`max-width: 639px`) input/select/textarea 글자 크기 14px로 조정
  - `layout.tsx` viewport에 `maximumScale: 1, userScalable: false` 추가(모바일 포커스 줌 방지 목적, 사용자 승인)
  - 프로젝트 메모(상세/목록 카드) 텍스트 내 `http/https` URL을 새 창 링크(`target="_blank"`, `rel="noreferrer noopener"`)로 변환
- 프로젝트 모달 메모 textarea 기본 높이 `min-h-[300px]`로 조정(`src/components/projects/ProjectForm.tsx`).
- 검증: `npm run lint` 오류 0건(기존 Sidebar 경고 2건), `npm run build` 통과. 실기기 iOS 줌 동작/실데이터 메모 링크/모달 실제 사용성은 이 환경에서 미확인.

## 7. 환경 메모

- 2026-12-08 기준 `npm install` 완료 (`node_modules` 생성됨).
- `npm install` 중 deprecation 경고 및 audit 취약점 안내가 출력되었으나, 이번 작업에서 패키지 강제 업그레이드는 수행하지 않음.
- `기능정의서.md`는 gitignore 대상이라 git status에 표시되지 않을 수 있음.
