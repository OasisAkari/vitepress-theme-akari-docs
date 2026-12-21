---
tab: API
---

# 인라인 힌트: API

`DocHint`는 `m3e-rich-tooltip`과 `m3e-icon`을 기반으로 한 테마 컴포넌트입니다. `--md-sys-color-*`, `--md-sys-shape-*`, `--md-sys-motion-*` 토큰을 읽어 현재 색상, 대비, 모션 설정을 따릅니다.

## DocHint

| 속성 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `label` | `string` | `""` | 펼쳐졌을 때 표시할 배지 텍스트. 비워 두면 `kind`의 기본 레이블 |
| `title` | `string` | `""` | 데스크톱 툴팁 부제목 및 모바일 시트 제목(모바일에서 비워 두면 `label` 사용) |
| `text` | `string` | `""` | 인라인 코드, Markdown 링크, `\n` 또는 줄 바꿈 단락 구분을 지원하는 본문 |
| `kind` | `"detail" \| "tip" \| "rule" \| "limit"` | `"detail"` | 아이콘, 색상, 기본 레이블을 결정하는 종류 |
| `position` | `"above" \| "below" \| "above-after" \| "below-after"` | `"above"` | `m3e-rich-tooltip`에 전달하는 선호 표시 위치 |

| 슬롯 | 내용 |
| --- | --- |
| 기본 | `text` 뒤에 추가할 사용자 정의 인라인 내용(데스크톱·모바일 공통) |

| 출력 | 설명 |
| --- | --- |
| 이벤트 없음 | 열기, 고정, 호버, 시트 드래그 상태는 내부에서 관리 |

| CSS 클래스 / 토큰 | 역할 |
| --- | --- |
| `.doc-hint` | 인라인 루트 요소(`.doc-hint--detail`, `--tip`, `--rule`, `--limit`, `--open`, `--align-end`) |
| `.doc-hint__trigger` | 원형/알약형 트리거 버튼 |
| `.doc-hint__tooltip` | 타이포그래피와 줄 바꿈을 격리한 `<m3e-rich-tooltip>` |
| `.doc-hint-sheet` | 모바일 모달 하단 시트(`<= 640px`) |
| `--doc-hint-bg` | 트리거 배경색 토큰 |
| `--doc-hint-fg` | 트리거 전경색 토큰 |
| `--doc-hint-accent` | 제목 아이콘 및 포커스 링 강조색 |

## 내보내기

컴포넌트는 전역으로 등록되며 테마 진입점에서도 내보냅니다:

```ts
import { DocHint } from "vitepress-akari-theme-docs";
```

## 접근성

- 트리거는 `<button type="button">`이며 `aria-expanded`, `aria-haspopup="dialog"`, `aria-controls`, `aria-describedby`(데스크톱), 다국어 `aria-label`(`docHintOpenLabel`)을 제공합니다.
- 모바일 하단 시트는 `role="dialog"`, `aria-modal="true"`, `aria-labelledby`를 사용합니다.
- `Esc`를 누르면 힌트를 닫고 포커스를 트리거 버튼으로 되돌립니다.
- 전환 효과는 `prefers-reduced-motion: reduce`를 따릅니다.
