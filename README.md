# 준지 인생 트래킹 뱃지월드

<p align="center">
  하루의 좋은 선택을 기록하고,<br />
  가상의 성취 보상금으로 성장 흐름을 눈에 보이게 만드는 개인용 트래커 앱
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Expo-51-111111?style=for-the-badge&logo=expo&logoColor=white" alt="Expo" />
  <img src="https://img.shields.io/badge/React_Native-0.74-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native" />
  <img src="https://img.shields.io/badge/TypeScript-5.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/AsyncStorage-Local_First-2F2F2F?style=for-the-badge" alt="AsyncStorage" />
</p>

<p align="center">
  <a href="#preview">Preview</a> •
  <a href="#about-the-app">About</a> •
  <a href="#core-features">Core Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#getting-started">Getting Started</a>
</p>

## Preview

| Home | Today | History |
| --- | --- | --- |
| <img src="./assets/screenshots/home.png" alt="Home Screen" width="220" /> | <img src="./assets/screenshots/today.png" alt="Today Screen" width="220" /> | <img src="./assets/screenshots/history.png" alt="History Screen" width="220" /> |

| Badges | Reports |
| --- | --- |
| <img src="./assets/screenshots/badges.png" alt="Badges Screen" width="220" /> | <img src="./assets/screenshots/reports.png" alt="Reports Screen" width="220" /> |

## About The App

`준지 인생 트래킹 뱃지월드`는 절약, 공부, 운동, 독서, 생활습관 같은 행동을 기록하고, 그 선택을 가상의 보상금으로 환산해 성취감을 시각화하는 앱입니다.

일반적인 가계부처럼 실제 돈의 흐름을 추적하는 제품이 아니라, "오늘도 미래를 위해 잘 살았다"는 감각을 남기기 위한 자기 강화형 기록 경험에 초점을 맞췄습니다.

## Core Features

- 오늘 누적 보상금, 목표 달성 여부, streak를 홈에서 바로 확인할 수 있습니다.
- 행동 카테고리별 빠른 체크와 메모 기록으로 하루의 좋은 선택을 가볍게 남길 수 있습니다.
- 월간 캘린더와 날짜별 상세 기록으로 흐름을 되돌아볼 수 있습니다.
- 업적 시스템으로 획득한 배지와 잠긴 배지를 함께 보며 다음 목표를 세울 수 있습니다.
- 월간 리포트에서 카테고리별 합계, 가장 많이 한 행동, 최고 streak를 요약해서 보여줍니다.
- 모든 데이터는 `AsyncStorage`에 저장되어 앱을 껐다 켜도 기록이 유지됩니다.

## Screen Flow

| Screen | Description |
| --- | --- |
| Home | 오늘의 성취, 목표 진행률, 빠른 기록 진입 버튼, 주간 및 월간 요약을 보여줍니다. |
| Today | 행동 템플릿을 카테고리별로 정리해 빠르게 기록하고 오늘 남긴 로그를 바로 수정할 수 있습니다. |
| History | 월별 캘린더와 날짜별 로그 목록으로 얼마나 꾸준했는지 확인할 수 있습니다. |
| Badges | 잠긴 배지와 획득 배지를 함께 보여주며 다음 도전 과제를 제시합니다. |
| Reports | 월간 누적 보상금, 카테고리 차트, TOP 행동, 최고 streak를 요약합니다. |
| Settings | 목표 수치, 카테고리, 다크 모드, 초기화 옵션을 관리합니다. |

## Why This App

- 기록을 단순 체크리스트로 끝내지 않고 성취 흐름으로 보여줍니다.
- 작은 행동 하나도 보상 단위로 환산해 동기 부여를 강화합니다.
- 과거 로그는 스냅샷으로 저장되어 행동 템플릿이 바뀌어도 기록이 유지됩니다.
- 개인용 습관 트래커에 게임적인 보상 감각을 섞어 사용 경험을 더 오래 유지하게 설계했습니다.

## Tech Stack

- React Native
- Expo
- TypeScript
- React Navigation
- AsyncStorage

## Project Structure

```text
.
├── App.tsx
├── app.json
├── package.json
├── assets
│   └── screenshots
└── src
    ├── components
    ├── constants
    ├── context
    ├── navigation
    ├── screens
    ├── theme
    ├── types
    └── utils
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start Expo

```bash
npm run start
```

### 3. Run on each platform

```bash
npm run ios
npm run android
npm run web
```

### 4. Type check

```bash
npm run typecheck
```

## Data Model

- `settings`: 온보딩 완료 여부, 테마 모드
- `goals`: 하루 목표 보상금, 하루 목표 행동 수
- `actions`: 기본 행동과 사용자 정의 행동 템플릿
- `logs`: 행동 기록 스냅샷
- `badges`: 업적 조건과 해금 상태
- `customCategories`: 사용자가 추가한 카테고리

## Note

앱 안의 금액은 실제 송금이나 자산이 아니라, 스스로의 좋은 선택을 시각화하기 위한 가상 성취 보상금입니다.
