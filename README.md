# wfg-client

Wildfire Guard 프론트엔드. 산불 상황을 지도에 보여 주고, 확산 예측 · 위험도 · 대응 제안서 · AI 어시스턴트를 다루는 웹 화면이다.
React, TypeScript, MapLibre GL JS로 만들었고, 모든 데이터는 wfg-server API에서 받는다.

## 구조

| 경로 | 역할 |
|---|---|
| `src/components/` | 화면 틀: 로그인, 상단 헤더, 지도, 상황 · 제안 패널, 상황 보고, 위험도, 채팅, 관리자 |
| `src/runtime/` | 화면 동작: 지도 그리기, 시간 재생, 표 · 카드 · 팝업 렌더링, 로그인 세션 |
| `src/api/` | 서버 연결: API 명세 타입, 호출, 오류 처리, 장시간 작업 대기 |
| `src/api/screen/` | API 응답을 화면 표시 형태로 바꾸는 변환(예측, 제안서, 출처, 자원, 이벤트 등) |
| `src/models/` | 지도 도형 계산, 위험도 등급 |
| `src/data/`, `src/types/` | 화면 상태의 초기 틀과 타입 |
| `src/styles/` | 화면 · 지도 표지 스타일 |

## 처리 흐름

1. 사용자가 로그인하면 역할(통합지휘권자, 열람자, 상황 보고자, 전산 관리자)에 맞는 화면을 연다.
2. 산불을 고르면 지도 자료(경계, 마을, 시설, 자원)와 상황 보고, 화선을 서버에서 받아 지도에 그린다.
3. 확산 예측을 요청하면 작업이 끝날 때까지 기다린 뒤 1시간 간격 확산 범위와 위험도를 보여 주고, 시간 재생으로 범위 변화를 살핀다.
4. 대응 제안서를 받아 항목마다 제안 문장, 판단 근거, 출처 원문을 보여 준다. AI 어시스턴트로 질문하거나 상황을 정정한다.

## 실행

Node.js 22.12 이상, npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

`.env.local`의 `API_PROXY_TARGET`에 wfg-server 주소를 넣는다. 바탕지도와 위성영상은 외부 지도 서비스를 쓰므로 인터넷 연결이 필요하다.

```bash
npm run typecheck
npm run build
```
