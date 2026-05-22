# 비주얼노벨 스크립트 데이터 스키마

## 목적

`계획서.md`의 대본을 게임 엔진이 읽을 수 있는 JSON 데이터로 옮기기 위한 규칙이다.  
대본 원문은 사람이 읽기 좋은 문서로 유지하고, 실제 게임 실행용 데이터는 `data/script.sample.json` 같은 JSON 파일로 관리한다.

## 최상위 구조

```json
{
  "meta": {},
  "characters": {},
  "state": {},
  "scenes": []
}
```

### meta

게임 정보와 데이터 버전을 적는다.

```json
{
  "title": "쁘띠미뇽 메이드카페",
  "version": "0.1.0",
  "startScene": "prologue"
}
```

### characters

캐릭터 표시명, 색상, 기본 말투 메모를 적는다.

```json
{
  "hyejin": {
    "name": "혜진",
    "color": "#7f5a83",
    "tone": "정중함, 운명/징조/예감"
  }
}
```

화자 키 규칙:

- `narrator`: 지문
- `system`: 시스템 메시지
- `player`: 플레이어
- `manager`: 점장
- `guest`: 손님
- `hyejin`, `leni`, `tia`, `vanya`: 캐릭터

### state

게임 시작 시 기본값이다.

```json
{
  "affection": {
    "hyejin": 0,
    "leni": 0,
    "tia": 0,
    "vanya": 0
  },
  "flags": {}
}
```

## scene 구조

```json
{
  "id": "prologue",
  "title": "프롤로그: 첫 출근",
  "background": "cafe_entrance_morning",
  "introBackground": "scene_morning_hyejin",
  "choiceBackground": "scene_00_title",
  "stageMode": "speaker",
  "music": "cafe_morning",
  "tags": ["prologue"],
  "beats": [],
  "choices": []
}
```

장면 배경 필드:

- `background`: 장면의 기본 배경이다.
- `introBackground`: 첫 beat에서만 잠깐 보여줄 진입용 합성 이미지다. 두 번째 beat부터는 `background`로 돌아간다.
- `choiceBackground`: 장면 마지막 beat에서 선택지가 표시될 때만 보여줄 배경이다.
- `stageMode: "speaker"`: 합성 이미지가 아닌 배경에서 현재 말하는 캐릭터 스탠딩만 보여준다.

### id 규칙

- 영어 소문자, 숫자, `_`만 사용한다.
- 장면 역할이 드러나게 작성한다.
- 예시:
  - `prologue`
  - `morning_hyejin`
  - `first_guest_hyejin_good`
  - `ending_vanya`

### beats

대사, 지문, 시스템 메시지, 효과음을 순서대로 적는다.

#### 지문

```json
{
  "type": "narration",
  "background": "scene_01_morning_all",
  "text": "카페 문을 열자 디저트 향이 밀려온다."
}
```

`background`을 beat에 적으면 해당 대사/지문에서만 배경이 바뀐다. 장면 전체를 바꾸지 않고 특정 구간에 합성 이미지를 보여줄 때 사용한다.

#### 대사

```json
{
  "type": "line",
  "speaker": "hyejin",
  "expression": "flustered",
  "text": "불길한 예감이 들어요."
}
```

`expression`은 캐릭터 스탠딩 표정을 바꿀 때 사용한다. 생략하면 각 캐릭터의 `neutral` 표정을 사용한다.

사용 가능한 표정:

- 혜진: `neutral`, `flustered`, `serious`, `smile`, `hurt`
- 레니: `neutral`, `playful`, `big_smile`, `serious`, `down`
- 띠아: `neutral`, `shy`, `thinking`, `smile`, `anxious`
- 바냐: `neutral`, `sleepy`, `observing`, `soft_smile`, `distant`

#### 시스템 메시지

```json
{
  "type": "system",
  "text": "혜진의 호감도가 올랐다."
}
```

#### 효과음

```json
{
  "type": "sfx",
  "name": "door_bell"
}
```

#### 캐릭터 표시 제어

처음 구현에서는 생략 가능하지만, 나중에 스탠딩 CG를 붙일 때 사용한다.

```json
{
  "type": "stage",
  "show": [
    { "character": "hyejin", "pose": "nervous", "position": "left" }
  ],
  "hide": ["leni"]
}
```

## choices

선택지는 장면 마지막에 둔다. 선택지가 없으면 `next`를 사용한다.

```json
{
  "choices": [
    {
      "id": "help_hyejin",
      "label": "혜진을 돕는다.",
      "effects": [
        { "type": "affection", "target": "hyejin", "delta": 1 },
        { "type": "flag", "key": "morningPartner", "value": "hyejin" }
      ],
      "next": "morning_hyejin"
    }
  ]
}
```

선택지 필드:

- `id`: 선택지 내부 식별자
- `label`: 화면에 보이는 선택지 문구
- `kind`: `good`, `neutral`, `bad` 중 하나. 선택지가 호감도 판정과 관련 없으면 생략 가능
- `effects`: 선택 시 적용할 상태 변화
- `next`: 이동할 장면 ID
- `condition`: 선택지를 보이게 할 조건. 첫 버전에서는 생략 가능

## next와 branches

선택지가 없는 장면은 `next`로 다음 장면을 직접 지정한다.

```json
{
  "next": "first_guest_intro"
}
```

조건에 따라 자동으로 다음 장면이 달라지는 경우에는 `branches`를 사용한다. 엔진은 위에서 아래 순서대로 조건을 검사하고, 처음 만족하는 `next`로 이동한다.

```json
{
  "branches": [
    {
      "condition": { "flagEquals": { "morningPartner": "hyejin" } },
      "next": "first_guest_hyejin"
    },
    {
      "condition": { "flagEquals": { "morningPartner": "leni" } },
      "next": "first_guest_leni"
    }
  ]
}
```

`choices`, `next`, `branches`는 한 장면에서 동시에 남용하지 않는다.

## effects

### 호감도 변화

```json
{ "type": "affection", "target": "tia", "delta": 1 }
```

### 플래그 저장

```json
{ "type": "flag", "key": "breakTalkTia", "value": true }
```

### 전체 신뢰도

```json
{ "type": "trust", "delta": -1 }
```

### 엔딩 플래그

```json
{ "type": "flag", "key": "hyejinEndingFlag", "value": true }
```

### 엔딩 불가 플래그

```json
{ "type": "flag", "key": "hyejinEndingBlocked", "value": true }
```

## 조건식

첫 구현에서는 간단한 객체 조건만 사용한다.

```json
{
  "condition": {
    "flagEquals": {
      "morningPartner": "hyejin"
    }
  }
}
```

권장 조건:

- `flagEquals`
- `flagTruthy`
- `affectionAtLeast`
- `all`
- `any`

예시:

```json
{
  "condition": {
    "all": [
      { "affectionAtLeast": { "target": "hyejin", "value": 4 } },
      { "flagTruthy": "hyejinEndingFlag" }
    ]
  }
}
```

## 작성 원칙

- 한 scene은 하나의 명확한 장면 또는 선택지 결과만 담는다.
- 선택지 결과 대본은 별도 scene으로 분리한다.
- 좋은/보통/나쁜 선택지는 `kind`를 반드시 적는다.
- 호감도 변화가 있는 선택지는 `effects`에 반드시 기록한다.
- 대사 원문은 `계획서.md`와 같은 말투를 유지하되, JSON에서는 따옴표 안의 문장만 적는다.
- 구현 전 단계에서는 배경, 음악, 포즈 이름이 임시값이어도 괜찮다.
