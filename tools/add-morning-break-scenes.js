const fs = require("fs");
const path = require("path");

const scriptPath = path.resolve(__dirname, "../data/script.sample.json");
const script = JSON.parse(fs.readFileSync(scriptPath, "utf8"));

function n(text) {
  return { type: "narration", text };
}

function l(speaker, text) {
  return { type: "line", speaker, text };
}

function s(text) {
  return { type: "system", text };
}

function affection(target, delta) {
  return { type: "affection", target, delta };
}

function scene(id, title, beats, options = {}) {
  return {
    id,
    title,
    background: options.background || "cafe_hall_open",
    music: options.music || "cafe_open",
    tags: options.tags || ["morning_break"],
    beats,
    ...(options.choices ? { choices: options.choices } : {}),
    ...(options.next ? { next: options.next } : {})
  };
}

const scenesToAdd = [
  scene(
    "morning_break_hyejin",
    "오전 쉬는 시간: 혜진",
    [
      n("혜진은 구석 테이블에 앉아 주문표를 반듯하게 정리하고 있었다. 접힌 모서리 하나까지 맞추려는 손끝이 이상할 만큼 진지했다."),
      l("hyejin", "아까는... 큰 문제 없이 끝났습니다. 그렇지만 고양이 귀가 자꾸 흔들려서, 손님께서 제가 당황한 걸 보셨을지도 모르겠습니다."),
      l("player", "긴장했어요?"),
      l("hyejin", "아닙니다. 긴장이라기보다는... 심장이 먼저 뛰고 몸이 뒤늦게 따라온 느낌입니다."),
      n("혜진은 말끝을 흐리며 주문표를 다시 한 번 펴 보았다."),
      l("hyejin", "실수하지 않으려고 확인하면 느려지고, 빠르게 하려고 하면 확인이 부족해집니다. 어느 쪽이 더 나은 메이드인지... 아직 모르겠습니다."),
      s("혜진에게 어떻게 말할까?")
    ],
    {
      choices: [
        {
          id: "break_hyejin_good",
          label: "긴장해도 다시 확인하려는 게 혜진다운 장점 같아요.",
          kind: "good",
          effects: [affection("hyejin", 1)],
          next: "morning_break_hyejin_good"
        },
        {
          id: "break_hyejin_neutral",
          label: "연습하면 언젠가 익숙해질 거예요.",
          kind: "neutral",
          effects: [],
          next: "morning_break_hyejin_neutral"
        },
        {
          id: "break_hyejin_bad",
          label: "그 정도면 그냥 외우는 걸 포기하는 게 편하지 않아요?",
          kind: "bad",
          effects: [affection("hyejin", -1)],
          next: "morning_break_hyejin_bad"
        }
      ]
    }
  ),
  scene(
    "morning_break_hyejin_good",
    "오전 쉬는 시간: 혜진 좋은 선택",
    [
      l("player", "긴장해도 다시 확인하려는 게 혜진다운 장점 같아요. 손님 입장에선 그게 더 안심될 것 같은데요."),
      l("hyejin", "안심... 말입니까."),
      n("혜진의 귀가 아주 조금 세워졌다. 본인은 모르는 듯했지만, 꼬리 끝이 느리게 흔들렸다."),
      l("hyejin", "그렇게 봐주신다면... 조금은 다행입니다. 저는 완벽하게 하지 못하면 의미가 없다고 생각했습니다."),
      l("player", "완벽하지 않아도, 정성은 보여요."),
      l("hyejin", "정성이라... 그런 표현은 조금 낯섭니다. 하지만 싫지는 않습니다."),
      n("혜진은 주문표를 품에 안듯 모았다."),
      l("hyejin", "다음에는 확인이 느려지지 않도록, 그래도 빠뜨리지 않도록 해보겠습니다. 주인님께서 보셔도 부끄럽지 않게."),
      s("혜진의 호감도가 올랐다.")
    ],
    { next: "morning_break_common_end" }
  ),
  scene(
    "morning_break_hyejin_neutral",
    "오전 쉬는 시간: 혜진 보통 선택",
    [
      l("player", "연습하면 언젠가 익숙해질 거예요."),
      l("hyejin", "그렇겠지요. 반복은 대부분의 문제를 줄여줍니다."),
      n("혜진은 담담하게 고개를 끄덕였다. 말은 받아들였지만, 마음 깊은 곳까지 닿은 것 같지는 않았다."),
      l("hyejin", "그렇다면 쉬는 시간에도 조금만 더 확인하겠습니다. 익숙해지기 전까지는 손을 멈추면 안 될 것 같습니다."),
      l("player", "너무 무리하진 말아요."),
      l("hyejin", "예. 무리하지 않는 선에서... 무리하겠습니다."),
      s("호감도 변화는 없다.")
    ],
    { next: "morning_break_common_end" }
  ),
  scene(
    "morning_break_hyejin_bad",
    "오전 쉬는 시간: 혜진 나쁜 선택",
    [
      l("player", "그 정도면 그냥 외우는 걸 포기하는 게 편하지 않아요?"),
      l("hyejin", "포기... 말입니까."),
      n("혜진의 손끝이 주문표 위에서 멈췄다. 잠깐의 침묵이 생각보다 길게 이어졌다."),
      l("hyejin", "편한 방법이 언제나 좋은 방법은 아니라고 배웠습니다. 하지만 제가 그렇게 보였다면... 아직 많이 부족한 모양입니다."),
      l("player", "그런 뜻은 아니었는데."),
      l("hyejin", "괜찮습니다. 지적은 받아들이겠습니다."),
      n("혜진은 주문표를 더 단단히 쥐었다. 아까보다 자세가 반듯해졌지만, 표정은 조금 멀어졌다."),
      s("혜진의 호감도가 내려갔다.")
    ],
    { next: "morning_break_common_end" }
  ),

  scene(
    "morning_break_leni",
    "오전 쉬는 시간: 레니",
    [
      n("레니는 홀 한가운데에서 냅킨을 접고 있었다. 그런데 평범한 삼각형이 아니라, 작은 곰돌이 귀가 달린 모양이었다."),
      l("leni", "짜잔! 쁘띠미뇽 특제 곰돌이 냅킨! 손님이 이걸 보면 딱 생각하는 거야. 아, 여긴 뭔가 신난다!"),
      l("player", "쉬는 시간에도 준비 중이네요."),
      l("leni", "쉬는 시간은 충전 시간이자 작전 시간이거든. 손님은 문 열고 들어온 첫 3초를 기억해. 그러니까 그 3초를 빵 터지게 만들어야 해!"),
      n("레니는 냅킨 곰돌이를 손바닥 위에 올리고 살짝 흔들었다."),
      l("leni", "근데 너무 튀면 손님이 부담스러울까? 음, 귀여움과 소란의 경계선은 은근 어렵단 말이지."),
      s("레니에게 어떻게 말할까?")
    ],
    {
      choices: [
        {
          id: "break_leni_good",
          label: "그래서 네 인사가 기억에 남는 거구나.",
          kind: "good",
          effects: [affection("leni", 1)],
          next: "morning_break_leni_good"
        },
        {
          id: "break_leni_neutral",
          label: "확실히 눈에 띄긴 해요.",
          kind: "neutral",
          effects: [],
          next: "morning_break_leni_neutral"
        },
        {
          id: "break_leni_bad",
          label: "조금 조용한 편이 더 편한 손님도 있을 것 같아요.",
          kind: "bad",
          effects: [affection("leni", -1)],
          next: "morning_break_leni_bad"
        }
      ]
    }
  ),
  scene(
    "morning_break_leni_good",
    "오전 쉬는 시간: 레니 좋은 선택",
    [
      l("player", "그래서 네 인사가 기억에 남는 거구나. 그냥 시끄러운 게 아니라, 첫 순간을 만들어주는 거였네요."),
      l("leni", "오오, 신입 군! 오늘 감 잡았는데? 맞아, 레니의 인사는 폭죽 같은 거야. 펑 하고 터져서 마음을 환하게 만드는 거!"),
      n("레니가 냅킨 곰돌이를 플레이어 쪽으로 내밀었다."),
      l("leni", "이건 특별히 작전 참모에게 수여하는 훈장! 이름하여 잘 봐줬곰 메달!"),
      l("player", "이름이 방금 정해진 것 같은데요."),
      l("leni", "중요한 건 속도야, 속도!"),
      n("레니가 활짝 웃었다. 장난스러운 웃음이었지만, 인정받아 기쁜 마음이 그대로 묻어났다."),
      s("레니의 호감도가 올랐다.")
    ],
    { next: "morning_break_common_end" }
  ),
  scene(
    "morning_break_leni_neutral",
    "오전 쉬는 시간: 레니 보통 선택",
    [
      l("player", "확실히 눈에 띄긴 해요."),
      l("leni", "그치? 눈에 띄는 건 성공이지!"),
      n("레니는 웃었지만, 잠깐 냅킨 곰돌이의 귀를 만지작거렸다."),
      l("leni", "음, 근데 눈에 띄는 거랑 마음에 남는 건 조금 다르긴 해. 좋아, 다음엔 둘 다 노려볼게!"),
      l("player", "레니다운 목표네요."),
      l("leni", "당연하지. 레니는 작은 목표엔 잘 안 멈춘다구."),
      s("호감도 변화는 없다.")
    ],
    { next: "morning_break_common_end" }
  ),
  scene(
    "morning_break_leni_bad",
    "오전 쉬는 시간: 레니 나쁜 선택",
    [
      l("player", "조금 조용한 편이 더 편한 손님도 있을 것 같아요."),
      l("leni", "으음, 그 말도 맞긴 한데..."),
      n("레니의 목소리가 살짝 낮아졌다. 냅킨 곰돌이가 손바닥 위에서 힘없이 접혔다."),
      l("leni", "레니가 너무 앞서가면 손님도 같이 뛰어야 하니까 힘들 수 있겠네. 알겠어. 조금 줄여볼게."),
      l("player", "완전히 줄이라는 뜻은 아니었어요."),
      l("leni", "응, 알아. 그래도 오늘은 일단 조용한 곰 모드로 가볼까."),
      n("말은 장난스럽게 끝났지만, 레니의 웃음은 평소보다 작았다."),
      s("레니의 호감도가 내려갔다.")
    ],
    { next: "morning_break_common_end" }
  ),

  scene(
    "morning_break_tia",
    "오전 쉬는 시간: 띠아",
    [
      n("띠아는 메뉴판 옆에 작은 색연필들을 가지런히 놓고 있었다. 손님들이 남긴 취향 메모가 색깔별로 정리되어 있었다."),
      l("tia", "빨간색은 진한 맛, 노란색은 산뜻한 맛, 초록색은 부담 없는 맛... 이렇게 해두면 다음에 오셨을 때 조금 덜 헤매실 것 같아서요."),
      l("player", "손님 취향을 전부 기억하려고요?"),
      l("tia", "전부는 못 해요. 그래도 기억하려고 한 흔적이 있으면... 손님도 조금은 편하지 않을까요."),
      n("띠아는 작은 메모 카드 하나를 조심스럽게 뒤집었다."),
      l("tia", "말로 크게 환영하는 건 아직 어렵지만, 색으로는 조금 더 잘 말할 수 있으니까요."),
      s("띠아에게 어떻게 말할까?")
    ],
    {
      choices: [
        {
          id: "break_tia_good",
          label: "그건 조용하지만 엄청 다정한 방식이네요.",
          kind: "good",
          effects: [affection("tia", 1)],
          next: "morning_break_tia_good"
        },
        {
          id: "break_tia_neutral",
          label: "기억력이 좋네요.",
          kind: "neutral",
          effects: [],
          next: "morning_break_tia_neutral"
        },
        {
          id: "break_tia_bad",
          label: "그냥 주문 기록으로 남기면 되지 않아요?",
          kind: "bad",
          effects: [affection("tia", -1)],
          next: "morning_break_tia_bad"
        }
      ]
    }
  ),
  scene(
    "morning_break_tia_good",
    "오전 쉬는 시간: 띠아 좋은 선택",
    [
      l("player", "그건 조용하지만 엄청 다정한 방식이네요. 손님도 분명 알아볼 거예요."),
      l("tia", "다정... 한가요?"),
      n("띠아의 눈이 동그랗게 커졌다. 그리고 아주 천천히, 색연필 하나를 더 반듯하게 밀어 넣었다."),
      l("tia", "저는 그냥... 제가 할 수 있는 만큼만 하고 있다고 생각했어요. 그런데 그렇게 말해주시니까 조금 안심돼요."),
      l("player", "띠아가 말하지 않아도 전해지는 게 있어요."),
      l("tia", "그럼 다음엔... 조금 더 잘 전해지게 해볼게요. 너무 흐리지만 않게."),
      n("띠아는 노란색 메모 카드에 작은 별표를 하나 그렸다."),
      s("띠아의 호감도가 올랐다.")
    ],
    { next: "morning_break_common_end" }
  ),
  scene(
    "morning_break_tia_neutral",
    "오전 쉬는 시간: 띠아 보통 선택",
    [
      l("player", "기억력이 좋네요."),
      l("tia", "아, 네. 기억하려고... 자주 적어둬서요."),
      n("띠아는 수줍게 웃었다. 칭찬은 받았지만, 자신이 중요하게 여긴 마음까지 닿은 것 같지는 않았다."),
      l("tia", "그래도 틀리면 안 되니까, 기록이랑 같이 보는 게 좋겠죠. 색만 믿으면 실수할 수도 있으니까요."),
      l("player", "꼼꼼해서 좋아요."),
      l("tia", "꼼꼼... 네. 그건 조금 자신 있어요."),
      s("호감도 변화는 없다.")
    ],
    { next: "morning_break_common_end" }
  ),
  scene(
    "morning_break_tia_bad",
    "오전 쉬는 시간: 띠아 나쁜 선택",
    [
      l("player", "그냥 주문 기록으로 남기면 되지 않아요? 굳이 색까지 나눌 필요가 있나 해서요."),
      l("tia", "아... 그렇죠. 기록이면 충분할 수도 있어요."),
      n("띠아는 색연필들을 천천히 모았다. 조금 전까지 가지런하던 색들이 손안에서 한꺼번에 작아졌다."),
      l("tia", "제가 괜히 복잡하게 생각했나 봐요. 손님을 편하게 해드리려고 한 건데, 오히려 제 방식에만 신경 쓴 걸 수도 있고요."),
      l("player", "아니, 방식이 나쁘다는 건 아니었어요."),
      l("tia", "괜찮아요. 조금 더 단순하게 해볼게요."),
      n("띠아는 메모 카드를 덮었다. 색이 사라진 테이블이 유난히 조용해 보였다."),
      s("띠아의 호감도가 내려갔다.")
    ],
    { next: "morning_break_common_end" }
  ),

  scene(
    "morning_break_vanya",
    "오전 쉬는 시간: 바냐",
    [
      n("바냐는 창가 근처 의자에 앉아 있었다. 눈은 반쯤 감겨 있었지만, 손끝은 홀의 자리 배치를 따라 천천히 움직이고 있었다."),
      l("vanya", "저쪽 자리는 햇빛이 조금 따뜻하고... 안쪽 자리는 소리가 덜 닿아요. 졸린 손님은 안쪽이 좋고, 들뜬 손님은 창가가 좋아요."),
      l("player", "쉬는 시간에도 홀을 보고 있었어요?"),
      l("vanya", "응... 눈을 감으면 더 잘 보여요. 사람들 주변에 작은 나비들이 떠다니는 것 같아서."),
      n("바냐는 하품을 참듯 입가를 가렸다."),
      l("vanya", "나비가 느리면 쉬고 싶은 거고, 빨리 흔들리면 뭔가 찾고 있는 거예요. 오늘은... 다들 조금 바빠 보여요."),
      s("바냐에게 어떻게 말할까?")
    ],
    {
      choices: [
        {
          id: "break_vanya_good",
          label: "그래서 바냐가 안내한 자리는 항상 편안한가 봐요.",
          kind: "good",
          effects: [affection("vanya", 1)],
          next: "morning_break_vanya_good"
        },
        {
          id: "break_vanya_neutral",
          label: "졸리면 조금 쉬어도 돼요.",
          kind: "neutral",
          effects: [],
          next: "morning_break_vanya_neutral"
        },
        {
          id: "break_vanya_bad",
          label: "쉬는 시간엔 정말 쉬는 게 좋지 않아요?",
          kind: "bad",
          effects: [affection("vanya", -1)],
          next: "morning_break_vanya_bad"
        }
      ]
    }
  ),
  scene(
    "morning_break_vanya_good",
    "오전 쉬는 시간: 바냐 좋은 선택",
    [
      l("player", "그래서 바냐가 안내한 자리는 항상 편안한가 봐요. 그냥 감으로 하는 게 아니었네요."),
      l("vanya", "감도 맞고... 관찰도 맞아요. 둘 사이에서 졸고 있는 느낌."),
      n("바냐가 희미하게 웃었다. 감긴 눈꺼풀 아래로 기분 좋은 느슨함이 번졌다."),
      l("vanya", "주인님은 이상하다고 안 하네요. 나비가 보인다고 하면 보통은 조금 이상하게 보는데."),
      l("player", "바냐한테는 그게 손님을 보는 방식이니까요."),
      l("vanya", "응... 그 말, 조용해서 좋아요."),
      n("바냐는 의자 등받이에 기대며 작게 숨을 내쉬었다. 이번엔 정말 편안해 보였다."),
      s("바냐의 호감도가 올랐다.")
    ],
    { next: "morning_break_common_end" }
  ),
  scene(
    "morning_break_vanya_neutral",
    "오전 쉬는 시간: 바냐 보통 선택",
    [
      l("player", "졸리면 조금 쉬어도 돼요."),
      l("vanya", "응... 쉬고 있어요. 아주 조금 일하는 모양으로."),
      n("바냐는 느리게 고개를 끄덕였다. 배려는 고마운 듯했지만, 자신이 보고 있던 것까지 이해받은 표정은 아니었다."),
      l("vanya", "조금만 더 보고 잘게요. 손님들이 오기 전에 나비 길을 정리해두면 편하니까."),
      l("player", "나비 길이라니, 바냐답네요."),
      l("vanya", "응... 바냐답게 졸린 길이에요."),
      s("호감도 변화는 없다.")
    ],
    { next: "morning_break_common_end" }
  ),
  scene(
    "morning_break_vanya_bad",
    "오전 쉬는 시간: 바냐 나쁜 선택",
    [
      l("player", "쉬는 시간엔 정말 쉬는 게 좋지 않아요? 계속 보고 있으면 더 피곤할 텐데요."),
      l("vanya", "그런가..."),
      n("바냐의 손끝이 멈췄다. 창가로 들어오던 빛이 의자 아래로 천천히 밀려났다."),
      l("vanya", "나는 쉬면서 보는 건데. 그래도 그렇게 보이면... 눈 감고 있을게요."),
      l("player", "걱정돼서 한 말이었어요."),
      l("vanya", "응. 걱정은 따뜻한데, 조금 무거워요."),
      n("바냐는 눈을 감았다. 하지만 이번 잠깐의 침묵은 낮잠처럼 편안하지 않았다."),
      s("바냐의 호감도가 내려갔다.")
    ],
    { next: "morning_break_common_end" }
  ),

  scene(
    "morning_break_common_end",
    "오전 쉬는 시간 종료",
    [
      n("짧은 쉬는 시간이 끝나고, 카페 안쪽에서 새로 구운 디저트 향이 퍼지기 시작했다. 조용하던 홀도 조금씩 다시 움직였다."),
      l("manager", "슬슬 준비할게요. 점심 시간에는 대기 손님이 생길 수 있으니까, 각자 위치 확인해주세요."),
      l("hyejin", "주문표 확인 완료했습니다. 이번에는 테이블 번호도 먼저 보겠습니다."),
      l("leni", "빰빠밤~ 점심 러시 행진 준비! 곰돌이 에너지 충전 완료!"),
      l("tia", "메뉴판 색... 전부 맞춰뒀어요. 추천 카드도 바로 꺼낼 수 있어요."),
      l("vanya", "나비들이 조금 빨라졌어요... 손님들이 곧 들어올 것 같아요."),
      n("문밖에서 여러 사람의 발소리가 겹쳐 들렸다. 이제 진짜 바쁜 시간이 시작된다."),
      s("다음 장면은 점심 러시로 이어진다.")
    ],
    { next: "lunch_rush_intro" }
  ),
  scene(
    "lunch_rush_intro",
    "점심 러시: 공통 도입",
    [
      n("점심 시간이 가까워지자, 문 앞에는 어느새 작은 줄이 생겼다. 메뉴판을 보는 손님, 사진을 찍는 손님, 자리를 찾는 손님이 한꺼번에 들어왔다."),
      l("manager", "좋아요. 지금부터는 속도보다 흐름이 중요해요. 누구 한 명이 막히면 모두 같이 느려져요."),
      l("leni", "흐름이라면 맡겨줘! 레니는 파도도 탑승 가능!"),
      l("hyejin", "파도에 탑승하면 주문표가 젖을 가능성이 있습니다."),
      l("tia", "그, 그런 파도는 아닐 것 같아요... 아마도요."),
      l("vanya", "파도가 오면... 안쪽 자리부터 젖어요."),
      n("잠깐 사이에 홀 곳곳에서 작은 문제가 동시에 피어났다. 새 손님 안내, 추천 메뉴 설명, 주문 확인, 자리 정리. 누구를 먼저 도와야 할지 정해야 한다."),
      s("누구를 우선 도울까?")
    ],
    {
      background: "cafe_hall_lunch",
      music: "cafe_busy",
      tags: ["lunch_rush"],
      choices: [
        { id: "lunch_help_hyejin", label: "혜진의 주문 확인을 돕는다.", next: "sample_end" },
        { id: "lunch_help_leni", label: "레니의 손님 안내를 돕는다.", next: "sample_end" },
        { id: "lunch_help_tia", label: "띠아의 추천 설명을 돕는다.", next: "sample_end" },
        { id: "lunch_help_vanya", label: "바냐의 자리 배정을 돕는다.", next: "sample_end" }
      ]
    }
  )
];

const breakIntro = script.scenes.find((item) => item.id === "morning_break_intro");
if (!breakIntro) {
  throw new Error("morning_break_intro scene not found");
}

const introTargets = {
  break_hyejin: "morning_break_hyejin",
  break_leni: "morning_break_leni",
  break_tia: "morning_break_tia",
  break_vanya: "morning_break_vanya"
};

breakIntro.choices = (breakIntro.choices || []).map((choice) => ({
  ...choice,
  next: introTargets[choice.id] || choice.next
}));

const idsToReplace = new Set(scenesToAdd.map((item) => item.id));
script.scenes = script.scenes.filter((item) => !idsToReplace.has(item.id));

const sampleEndIndex = script.scenes.findIndex((item) => item.id === "sample_end");
if (sampleEndIndex === -1) {
  script.scenes.push(...scenesToAdd);
} else {
  script.scenes.splice(sampleEndIndex, 0, ...scenesToAdd);
}

fs.writeFileSync(scriptPath, `${JSON.stringify(script, null, 2)}\n`, "utf8");
console.log(`Added ${scenesToAdd.length} morning break scenes.`);
