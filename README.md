# 준지 인생 트래킹 뱃지월드

React Native + Expo + TypeScript로 만든 개인용 성장 트래커 앱입니다.  
절약, 공부, 운동, 독서, 생활습관 행동을 기록하고 가상의 성취 보상금으로 시각화해, "나는 오늘도 미래를 위해 잘 살았다"는 감각을 남기도록 설계했습니다.

## 기술 스택

- React Native
- Expo
- TypeScript
- React Navigation
- AsyncStorage

## 핵심 기능

- 온보딩으로 앱 철학과 사용 방식을 소개
- 홈에서 오늘의 누적 보상금, 목표 진행률, streak, 추천 행동 확인
- 행동 카테고리별 빠른 체크 및 메모 기록
- 커스텀 행동 추가/편집/삭제
- 기록 수정/삭제
- 히스토리 캘린더와 날짜별 상세 기록
- streak 및 배지 시스템
- 월간 누적 보상금, 카테고리별 합계, TOP 3 행동 리포트
- 다크모드 토글
- AsyncStorage 기반 로컬 영구 저장

## 프로젝트 폴더 구조

```text
.
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
└── src
    ├── components
    │   ├── ActionCard.tsx
    │   ├── AmountBarChart.tsx
    │   ├── AnimatedAmount.tsx
    │   ├── AppScreen.tsx
    │   ├── BadgeCard.tsx
    │   ├── BadgeUnlockModal.tsx
    │   ├── CalendarGrid.tsx
    │   ├── Card.tsx
    │   ├── EmptyState.tsx
    │   ├── LogItem.tsx
    │   ├── PrimaryButton.tsx
    │   └── ProgressBar.tsx
    ├── constants
    │   ├── badges.ts
    │   ├── categories.ts
    │   ├── defaultActions.ts
    │   └── messages.ts
    ├── context
    │   └── AppContext.tsx
    ├── navigation
    │   ├── AppNavigator.tsx
    │   └── types.ts
    ├── screens
    │   ├── ActionFormScreen.tsx
    │   ├── BadgesScreen.tsx
    │   ├── HistoryScreen.tsx
    │   ├── HomeScreen.tsx
    │   ├── LogFormScreen.tsx
    │   ├── OnboardingScreen.tsx
    │   ├── ReportsScreen.tsx
    │   ├── SettingsScreen.tsx
    │   └── TodayScreen.tsx
    ├── theme
    │   └── index.ts
    ├── types
    │   └── models.ts
    └── utils
        ├── badges.ts
        ├── date.ts
        ├── format.ts
        ├── id.ts
        └── stats.ts
```

## 전체 화면 흐름

1. 온보딩
   앱 목적과 성취 보상 흐름을 이해하고 시작합니다.
2. 홈
   오늘의 보상금, 목표 진행률, streak, 추천 행동, 빠른 추가를 확인합니다.
3. 오늘
   행동을 빠르게 체크하거나 메모와 함께 상세 기록합니다. 오늘 기록 리스트도 수정/삭제할 수 있습니다.
4. 행동 추가/편집
   기본 행동과 커스텀 행동을 관리합니다.
5. 히스토리
   월간 캘린더에서 잘한 날과 덜 채운 날을 보고, 날짜별 기록을 확인합니다.
6. 배지
   획득한 배지와 잠긴 배지를 함께 보며 다음 목표를 설정합니다.
7. 리포트
   이번 달 누적 보상금, 카테고리별 합계, TOP 3 행동, 최고 streak를 확인합니다.
8. 설정
   하루 목표, 카테고리, 다크모드, 데이터 초기화를 관리합니다.

## 핵심 상태관리 구조

`src/context/AppContext.tsx`에서 단일 전역 상태를 관리합니다.

- `settings`
  - `hasCompletedOnboarding`
  - `themeMode`
- `goals`
  - `dailyRewardGoal`
  - `dailyActionCountGoal`
- `actions`
  - 기본 행동 + 사용자 정의 행동
- `logs`
  - 행동 기록 스냅샷
- `badges`
  - 업적 조건과 해금 상태
- `customCategories`
  - 설정에서 추가한 사용자 정의 카테고리
- `pendingBadgeIds`
  - 새 배지 모달 표시용 임시 큐

상태는 AsyncStorage에 저장되며, 로그/목표 변경 시 배지와 streak 판단에 필요한 파생 데이터가 다시 계산됩니다.

## 데이터 모델

- `HabitAction`
  - `id`
  - `title`
  - `category`
  - `reward`
  - `repeatable`
  - `dailyLimit`
  - `icon`
  - `isDefault`
- `ActionLog`
  - `id`
  - `actionId`
  - `titleSnapshot`
  - `rewardSnapshot`
  - `categorySnapshot`
  - `memo`
  - `createdAt`
- `Badge`
  - `id`
  - `title`
  - `description`
  - `conditionType`
  - `conditionValue`
  - `unlockedAt`
- `UserGoal`
  - `dailyRewardGoal`
  - `dailyActionCountGoal`

## 실행 방법

```bash
npm install
npm run start
```

추가 실행:

```bash
npm run ios
npm run android
npm run web
```

타입 체크:

```bash
npm run typecheck
```

## 제품 설계 포인트

- 보상금은 실제 송금 기능이 아니라 자기 칭찬을 위한 가상 적립금입니다.
- 홈 화면의 큰 숫자, streak, 추천 행동, 칭찬 문구로 즉각적인 성취감을 줍니다.
- 월간 리포트에서는 "한 달간 모아온 돈"을 크게 보여 성취 흐름이 직관적으로 느껴지도록 했습니다.
- 기록은 스냅샷 형태로 저장해, 행동 템플릿이 바뀌어도 과거 기록은 유지됩니다.

## 참고

- 이 앱은 기본 행동 데이터를 포함하고 있어 설치 직후 바로 사용할 수 있습니다.
