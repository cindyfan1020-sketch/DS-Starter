---
kind: component
component: Review
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=239-2899&m=dev
facts_complete: true
open_questions: 0

---

# 컴포넌트 구현 계획

부품 이름: Review (variant "Review", node 239:2899)
기존 구현: ReviewScale variant already implemented (node 239:2900)
Storybook 그룹: Patterns/Review

## 1. 요청과 적용 규칙

- 요청한 작업: Add "Review" variant story to existing Review component. Avatar + name/date header + body text.
- Figma 파일·노드·조회 시점: 239:2899, MCP queried this session.
- 대상 코드·토큰 기준 버전: tokens.css (current), no new tokens needed.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Single review card: avatar + reviewer name/date + body text | Display-only, no interaction | confirmed |
| 누를 수 있는 영역 | None in Figma | Not interactive | confirmed |
| 클릭/선택/열림 동작 | None | None | confirmed |
| 키보드·포커스 범위 | None | N/A | confirmed |
| disabled 동작 | None | N/A | confirmed |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: ReviewScale already in `src/components/Review/Review.stories.tsx`
- 기존 원본 수정 또는 새 부품이 필요한 이유: Add Review variant story to same file
- 변경할 파일:
  - MODIFY `src/components/Review/Review.stories.tsx` (add Review story, no changes to ReviewScale)
- 승인된 변경에서 영향받는 기존 사용처: None (new story only)

## 4. Nested parts

No Figma component instances. Avatar is a solid circle (no image instance in Figma — just a filled ellipse).

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 223:1533 (container) | MCP | Default only | Full component | — | — | 567×102px, no bg/border/shadow | confirmed |
| 223:1512 (avatar) | MCP | Default only | Avatar circle | — | — | 40×40, rounded-full, #DDD | confirmed |
| 223:1513 (name) | MCP | Default only | Reviewer name | — | — | 16px/600, #222, left 52px | confirmed |
| 223:1519 (date) | MCP | Default only | Date text | — | — | 14px/400, #717171, left 52px, top 21px | confirmed |
| 223:1524 (body) | MCP | Default only | Review body text | — | — | 14px/400, #222, top 50px, w 567px | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: No focus states in Figma.
- Figma에 실제로 없는 상태·조합: No hover, active, focus, disabled variants.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Avatar fill | #DDDDDD | --color-neutral-03 | — | var(--color-neutral-03) | ✅ | — |
| Name text | #222222 | --color-shade-02 | --color-text | var(--color-text) | ✅ | — |
| Date text | #717171 | --color-neutral-07 | --color-text-secondary | var(--color-text-secondary) | ✅ | — |
| Body text | #222222 | --color-shade-02 | --color-text | var(--color-text) | ✅ | — |

## 7. 원본 아이콘·asset

No icons. Avatar is a solid filled circle (no image asset needed — CSS border-radius: 50% with background color).

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| avatarSrc | Task spec | string \| undefined | If provided, shows img; otherwise solid circle | — | confirmed |
| name | Task spec | "Hanna" | Reviewer name text | — | confirmed |
| date | Task spec | "January 2023" | Date text | — | confirmed |
| body | Task spec | "We had a delightful stay!..." | Body text | — | confirmed |

## 9. Q&A와 사용자 결정

No open questions. All values from MCP.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Container size | 567×102px, no bg/border/shadow | Storybook visual | pending |
| Avatar | 40×40 circle, #DDD | Storybook visual | pending |
| Name | "Hanna", 16px/600, #222 | Storybook visual | pending |
| Date | "January 2023", 14px/400, #717171 | Storybook visual | pending |
| Body | Full text, 14px/400, #222 | Storybook visual | pending |
| TypeScript | No errors | tsc --noEmit | pending |

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: pending
- 승인한 revision: pending
- 구현 전에 남은 조건: User approval
