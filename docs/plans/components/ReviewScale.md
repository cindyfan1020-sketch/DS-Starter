---
kind: component
component: ReviewScale
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/fWnTnGkosG4zddkOdQ3KHM/Airbnb-UI-Kit--Community-?node-id=239-2900&m=dev
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

부품 이름: ReviewScale
Figma 노드: 239:2900 (Review → Review Scale)
Storybook 그룹: Patterns/Review (새 그룹, Components 아님)

## 1. 요청과 적용 규칙

- 요청한 작업: Add story "ReviewScale" under Patterns/Review in Storybook. New component, no reuse of existing ProgressBar.
- Figma 파일·노드·조회 시점: 239:2900, MCP queried this session.
- 대상 코드·토큰 기준 버전: tokens.css (current), no new tokens needed.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | 6-row rating display (Cleanliness…Value), each with label + bar + score | Display-only pattern component, no interaction | confirmed |
| 누를 수 있는 영역 | None in Figma | Not interactive | confirmed |
| 클릭/선택/열림 동작 | None | None | confirmed |
| 키보드·포커스 범위 | Bars have role="meter" | aria-valuenow/min/max only | confirmed |
| disabled 동작 | None | N/A | confirmed |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: None (no Review directory exists)
- 기존 원본 수정 또는 새 부품이 필요한 이유: New component, new directory
- 변경할 파일:
  - CREATE `src/components/Review/Review.stories.tsx`
- 승인된 변경에서 영향받는 기존 사용처: None (new file)

## 4. Nested parts

No Figma instances inside this node. The bar is drawn with two stacked divs (track + fill), not a Figma component instance.

- Confirmed absence of nested instances: The MCP code shows only `<div>` and `<p>` elements, no component instances.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 239:2900 (container) | MCP | Default only | Full component | — | — | flex-col, gap 8px | confirmed |
| I239:2900;225:1540 (row 1) | MCP | Default only | Cleanliness row | — | — | flex, h 26px | confirmed |
| I239:2900;225:1537 (bar) | MCP | Default only | Rating bar | — | — | 104×4, rx 2 | confirmed |
| All 6 rows identical structure | MCP | Default only | All rows | Same layout, different label text | — | Same | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: No focus states in Figma.
- Figma에 실제로 없는 상태·조합: No hover, active, focus, disabled variants.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Label text | #222222 | --color-shade-02 | --color-text | var(--color-text) | ✅ | — |
| Score text | #222222 | --color-shade-02 | --color-text | var(--color-text) | ✅ | — |
| Bar track | #D3D3D3 | --color-neutral-04 | — | var(--color-neutral-04) | ✅ | — |
| Bar fill | #222222 | --color-shade-02 | --color-text | var(--color-text) | ✅ | — |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: No background on container (transparent).
- 신규 token: None needed.

## 7. 원본 아이콘·asset

No icons or SVG assets. The bar is two stacked divs (track + fill), computed dynamically from rating prop.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| items | Task spec | { label: string; rating: number }[] | Renders one row per item | — | confirmed |
| max | Task spec | 5 (default) | Used in fill width formula | — | confirmed |
| role="meter" | Task spec | — | aria-valuenow/min/max on each bar | — | confirmed |
| Story arg for rating | Task spec | Via args.items | Change rating in controls to see fill width change | — | confirmed |

## 9. Q&A와 사용자 결정

All values confirmed from MCP. No open questions.

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Bar border-radius: MCP says 4px, task spec says rx 2 | Use 2px (task spec) — matches visual screenshot (slightly rounded, not full pill) | Use 2px per task spec | resolved |
| Q-02 | Score line-height: MCP says 26px, task says normal | Use 26px (MCP) — vertically centers 12px text in 26px row | Use 26px per MCP | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 309×196px, transparent bg | Storybook iframe + computed style | pending |
| 모든 row | 6 rows, each 26px high, 309px wide | Storybook visual | pending |
| Bar fill width | 4.8/5 × 104 = 99.84px ≈ 100px | Computed style on fill div | pending |
| Accessibility | 6 meter roles with correct aria values | Storybook play test | pending |
| TypeScript | No errors | tsc --noEmit | pending |

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: pending
- 승인한 revision: pending
- 구현 전에 남은 조건: User approval of this plan
