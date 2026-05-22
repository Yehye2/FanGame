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

function flag(key, value) {
  return { type: "flag", key, value };
}

function trust(delta) {
  return { type: "trust", delta };
}

function scene(id, title, beats, options = {}) {
  return {
    id,
    title,
    background: options.background || "cafe_window_afternoon",
    music: options.music || "cafe_tense",
    tags: options.tags || ["complaint"],
    beats,
    ...(options.choices ? { choices: options.choices } : {}),
    ...(options.next ? { next: options.next } : {}),
    ...(options.branches ? { branches: options.branches } : {})
  };
}

const openingChoices = {
  complaint_open_good: {
    effects: [trust(1), flag("complaintOpening", "good")],
    next: "complaint_open_good"
  },
  complaint_open_neutral: {
    effects: [flag("complaintOpening", "neutral")],
    next: "complaint_open_neutral"
  },
  complaint_open_bad: {
    effects: [trust(-1), flag("complaintOpening", "bad")],
    next: "complaint_open_bad"
  }
};

const scenesToAdd = [
  scene(
    "complaint_open_good",
    "컴플레인 대응: 좋은 첫 대응",
    [
      l("player", "기다리시는 동안 설명을 드리지 못해서 죄송합니다. 주문 내용부터 다시 확인해도 괜찮을까요?"),
      n("손님은 잠시 플레이어를 바라보다가 고개를 끄덕인다."),
      l("guest", "네. 확인 부탁드릴게요."),
      n("혜진의 표정이 조금 풀린다. 레니는 조용히 입구 쪽 손님들을 살피고, 띠아는 메모를 꺼낼 준비를 한다. 바냐는 손님 옆의 물컵을 조용히 확인한다."),
      s("전체 신뢰도가 올랐다.")
    ],
    { next: "complaint_partner_select" }
  ),
  scene(
    "complaint_open_neutral",
    "컴플레인 대응: 보통 첫 대응",
    [
      l("player", "잠시만요. 누가 주문을 받았는지 먼저 확인해볼게요."),
      l("guest", "네... 그런데 저는 누가 잘못했는지보다, 왜 설명이 없었는지가 더 불편했어요."),
      n("플레이어는 주문표를 확인한다. 절차는 필요하지만, 손님의 표정은 아직 풀리지 않는다."),
      l("hyejin", "주문표 확인도 중요하지만... 먼저 불편을 봐야 했을까요."),
      s("신뢰도 변화는 없다.")
    ],
    { next: "complaint_partner_select" }
  ),
  scene(
    "complaint_open_bad",
    "컴플레인 대응: 나쁜 첫 대응",
    [
      l("player", "점심 시간이 워낙 바빠서 전달이 조금 늦어진 것 같습니다."),
      n("손님의 표정이 굳어진다."),
      l("guest", "그건 제가 알 수 없는 일이잖아요. 저는 그냥 기다리고 있었고요."),
      n("홀의 공기가 더 조심스러워진다."),
      l("leni", "아... 이건 변명처럼 들렸겠다."),
      l("vanya", "꿈이 깨지는 소리가 났어요."),
      s("전체 신뢰도가 내려갔다.")
    ],
    { next: "complaint_partner_select" }
  ),
  scene(
    "complaint_partner_select",
    "컴플레인 대응: 해결 담당 선택",
    [
      n("초기 대응이 끝난 뒤, 이제 실제로 주문을 바로잡고 손님의 불편을 줄여야 한다."),
      l("hyejin", "주문표와 전달 내용을 다시 확인하겠습니다."),
      l("leni", "기다리시는 동안 불편하지 않게 홀 분위기는 제가 볼게요."),
      l("tia", "처음 주문하신 내용... 제가 기억하고 있을지도 몰라요."),
      l("vanya", "새 음료가 나올 때까지, 손님이 조금 덜 지치게 할 수 있어요."),
      s("누구와 함께 해결할까?")
    ],
    {
      choices: [
        { id: "complaint_with_hyejin", label: "혜진과 함께 주문을 다시 확인한다.", next: "complaint_hyejin_gate" },
        { id: "complaint_with_leni", label: "레니와 함께 분위기를 안정시킨다.", next: "complaint_leni_gate" },
        { id: "complaint_with_tia", label: "띠아와 함께 원래 주문을 복원한다.", next: "complaint_tia_gate" },
        { id: "complaint_with_vanya", label: "바냐와 함께 사과와 재안내를 맡는다.", next: "complaint_vanya_gate" }
      ]
    }
  ),

  scene("complaint_hyejin_gate", "컴플레인 대응: 혜진 준비", [s("혜진이 앞으로 나선다.")], {
    branches: [
      { condition: { flagTruthy: "breakTalkHyejin" }, next: "complaint_hyejin_bonus" },
      { condition: {}, next: "complaint_hyejin_plain" }
    ]
  }),
  scene("complaint_hyejin_bonus", "컴플레인 대응: 혜진 선행 대사", [
    l("hyejin", "신입님. 이번엔 제가 먼저 확인해볼게요. 다시 해보는 것도... 멋져질 수 있는 길이라고 하셨으니까요.")
  ], { next: "complaint_hyejin" }),
  scene("complaint_hyejin_plain", "컴플레인 대응: 혜진 선행 대사", [
    l("hyejin", "제가 확인하겠습니다. 손이 조금 떨리지만... 피하지 않겠습니다.")
  ], { next: "complaint_hyejin" }),
  scene(
    "complaint_hyejin",
    "컴플레인 대응: 혜진과 주문 재확인",
    [
      n("혜진은 주문표를 들고 손님 앞에 선다. 평소보다 긴장했지만, 시선을 피하지 않는다."),
      l("hyejin", "주인님, 불편을 드려 죄송합니다. 주문표와 전달 내용을 다시 확인하겠습니다."),
      s("혜진과 어떻게 움직일까?")
    ],
    {
      choices: [
        {
          id: "complaint_hyejin_good",
          label: "혜진, 아까처럼 하나씩 같이 확인하자.",
          kind: "good",
          effects: [affection("hyejin", 1), flag("complaintPartner", "hyejin"), flag("complaintSolve", "good")],
          next: "complaint_hyejin_good"
        },
        {
          id: "complaint_hyejin_neutral",
          label: "제가 주문표를 볼게요. 혜진은 주방에 전달해줘요.",
          kind: "neutral",
          effects: [flag("complaintPartner", "hyejin"), flag("complaintSolve", "neutral")],
          next: "complaint_hyejin_neutral"
        },
        {
          id: "complaint_hyejin_bad",
          label: "혜진이 실수한 건지 먼저 확인해야겠어요.",
          kind: "bad",
          effects: [affection("hyejin", -1), flag("complaintPartner", "hyejin"), flag("complaintSolve", "bad")],
          next: "complaint_hyejin_bad"
        }
      ]
    }
  ),
  scene("complaint_hyejin_good", "컴플레인 대응: 혜진 좋은 선택", [
    l("player", "혜진, 아까처럼 하나씩 같이 확인하자."),
    l("hyejin", "네. 먼저 원래 주문부터."),
    l("hyejin", "주인님께서 주문하신 음료는 따뜻한 밀크티, 디저트는 딸기 타르트가 맞으실까요?"),
    l("guest", "네. 그런데 나온 건 아이스 라떼였어요."),
    l("hyejin", "확인했습니다. 전달 과정에서 음료가 잘못 올라간 것으로 보입니다. 바로 새로 준비 요청드리고, 늦어진 디저트도 함께 확인하겠습니다."),
    l("hyejin", "기다리시는 동안 설명드리지 못한 점도 죄송합니다. 다음부터는 지연이 생기면 먼저 안내드리겠습니다."),
    l("guest", "네. 그렇게 말해주시니 괜찮아요."),
    l("hyejin", "이번 운명은... 도망치지 않고 바로잡았습니다."),
    s("혜진의 호감도가 올랐다.")
  ], { next: "complaint_result_gate" }),
  scene("complaint_hyejin_neutral", "컴플레인 대응: 혜진 보통 선택", [
    l("player", "제가 주문표를 볼게요. 혜진은 주방에 전달해줘요."),
    l("hyejin", "네. 전달하겠습니다."),
    n("플레이어는 원래 주문과 나온 음료를 확인하고, 혜진은 주방에 새 음료를 요청한다."),
    l("guest", "확인 감사합니다."),
    l("hyejin", "문제는 해결됐지만... 제가 직접 끝까지 확인하진 못했네요."),
    s("호감도 변화는 없다.")
  ], { next: "complaint_result_gate" }),
  scene("complaint_hyejin_bad", "컴플레인 대응: 혜진 나쁜 선택", [
    l("player", "혜진이 실수한 건지 먼저 확인해야겠어요."),
    l("hyejin", "제가... 실수했는지."),
    l("guest", "저는 누구를 탓하려는 건 아니고요."),
    l("hyejin", "전달 과정에서 음료가 잘못 올라간 것 같습니다. 죄송합니다."),
    n("주문은 다시 들어가지만, 손님 앞에서 책임 소재를 따지는 분위기가 되어 공기가 딱딱해진다."),
    l("hyejin", "실수를 바로잡는 것과... 실수한 사람을 먼저 찾는 건 다른 일이었네요."),
    s("혜진의 호감도가 내려갔다.")
  ], { next: "complaint_result_gate" }),

  scene("complaint_leni_gate", "컴플레인 대응: 레니 준비", [s("레니가 종을 내려놓고 앞으로 나선다.")], {
    branches: [
      { condition: { flagTruthy: "breakTalkLeni" }, next: "complaint_leni_bonus" },
      { condition: {}, next: "complaint_leni_plain" }
    ]
  }),
  scene("complaint_leni_bonus", "컴플레인 대응: 레니 선행 대사", [
    l("leni", "파트너, 이번엔 같이 웃어주는 쪽보다 같이 낮춰주는 쪽이네. 나 혼자 무리 안 할게.")
  ], { next: "complaint_leni" }),
  scene("complaint_leni_plain", "컴플레인 대응: 레니 선행 대사", [
    l("leni", "이번엔 빰빠밤 금지. 알았어, 레니 단장님 진지 모드.")
  ], { next: "complaint_leni" }),
  scene(
    "complaint_leni",
    "컴플레인 대응: 레니와 분위기 안정",
    [
      n("레니는 평소보다 낮은 목소리로 손님 옆에 선다. 종도 흔들지 않는다."),
      l("leni", "기다리게 해서 죄송합니다. 새 음료가 준비되는 동안 물 먼저 다시 챙겨드릴게요."),
      s("레니와 어떻게 움직일까?")
    ],
    {
      choices: [
        {
          id: "complaint_leni_good",
          label: "레니, 손님이 기다리는 동안 편히 계실 수 있게 도와줄래?",
          kind: "good",
          effects: [affection("leni", 1), flag("complaintPartner", "leni"), flag("complaintSolve", "good")],
          next: "complaint_leni_good"
        },
        {
          id: "complaint_leni_neutral",
          label: "레니는 주변 손님들 봐줘. 제가 직접 사과할게.",
          kind: "neutral",
          effects: [flag("complaintPartner", "leni"), flag("complaintSolve", "neutral")],
          next: "complaint_leni_neutral"
        },
        {
          id: "complaint_leni_bad",
          label: "레니, 네가 웃겨서 분위기 좀 풀어봐.",
          kind: "bad",
          effects: [affection("leni", -1), flag("complaintPartner", "leni"), flag("complaintSolve", "bad")],
          next: "complaint_leni_bad"
        }
      ]
    }
  ),
  scene("complaint_leni_good", "컴플레인 대응: 레니 좋은 선택", [
    l("player", "레니, 손님이 기다리는 동안 편히 계실 수 있게 도와줄래?"),
    l("leni", "응. 밝게 말고, 따뜻하게."),
    l("leni", "새 음료가 나올 때까지 오래 걸리지 않게 확인 중이에요. 기다리시는 동안 불편하지 않게 여기 먼저 놓아드릴게요."),
    l("guest", "감사합니다. 아까는 아무 설명이 없어서 더 당황했어요."),
    l("leni", "그럴 수 있어요. 기다림이 아무 설명 없이 길어지면, 작은 소리도 크게 들리니까요."),
    n("주변 손님들도 상황을 크게 신경 쓰지 않고 각자 대화를 이어간다."),
    l("leni", "이번 팡파레는 마음속으로만 울렸어."),
    s("레니의 호감도가 올랐다.")
  ], { next: "complaint_result_gate" }),
  scene("complaint_leni_neutral", "컴플레인 대응: 레니 보통 선택", [
    l("player", "레니는 주변 손님들 봐줘. 제가 직접 사과할게."),
    l("leni", "알겠어. 주변 분위기는 내가 잡아둘게."),
    n("플레이어는 손님에게 주문 오류를 사과하고, 레니는 입구와 주변 테이블을 조용히 챙긴다."),
    l("guest", "확인해주셔서 감사합니다."),
    l("leni", "해결은 됐네. 그래도 다음엔 나도 옆에서 제대로 온도 맞춰보고 싶어."),
    s("호감도 변화는 없다.")
  ], { next: "complaint_result_gate" }),
  scene("complaint_leni_bad", "컴플레인 대응: 레니 나쁜 선택", [
    l("player", "레니, 네가 웃겨서 분위기 좀 풀어봐."),
    l("leni", "지금... 웃기는 쪽?"),
    n("레니는 잠깐 망설이다가 억지로 밝은 표정을 만든다."),
    l("leni", "어... 레니 단장님이 새 음료 행진을 빠르게..."),
    l("guest", "죄송한데, 지금 장난처럼 넘길 일은 아닌 것 같아요."),
    l("leni", "맞아요. 죄송합니다. 제가 온도를 잘못 잡았어요."),
    l("leni", "파트너, 이건 장난감 꺼낼 타이밍이 아니었어."),
    s("레니의 호감도가 내려갔다.")
  ], { next: "complaint_result_gate" }),

  scene("complaint_tia_gate", "컴플레인 대응: 띠아 준비", [s("띠아가 메모 카드를 꼭 쥔다.")], {
    branches: [
      { condition: { flagTruthy: "breakTalkTia" }, next: "complaint_tia_bonus" },
      { condition: {}, next: "complaint_tia_plain" }
    ]
  }),
  scene("complaint_tia_bonus", "컴플레인 대응: 띠아 선행 대사", [
    l("tia", "제가 기억한 색이... 아직 남아 있어요. 작아도 오래 남는다고 하셨으니까, 말해볼게요.")
  ], { next: "complaint_tia" }),
  scene("complaint_tia_plain", "컴플레인 대응: 띠아 선행 대사", [
    l("tia", "아까 주문... 기억나는 것 같아요. 틀렸을 수도 있지만...")
  ], { next: "complaint_tia" }),
  scene(
    "complaint_tia",
    "컴플레인 대응: 띠아와 원래 주문 복원",
    [
      n("띠아는 작은 메모 카드를 들고 손님 옆에 선다. 손끝은 떨리지만, 눈은 메뉴판을 정확히 보고 있다."),
      l("tia", "주, 주인님. 처음 주문하신 내용... 확인해도 괜찮을까요?"),
      s("띠아와 어떻게 움직일까?")
    ],
    {
      choices: [
        {
          id: "complaint_tia_good",
          label: "띠아가 기억한 게 맞을 거야. 괜찮다면 손님께 확인해줄래?",
          kind: "good",
          effects: [affection("tia", 1), flag("complaintPartner", "tia"), flag("complaintSolve", "good")],
          next: "complaint_tia_good"
        },
        {
          id: "complaint_tia_neutral",
          label: "메모를 제가 보고 확인할게요.",
          kind: "neutral",
          effects: [flag("complaintPartner", "tia"), flag("complaintSolve", "neutral")],
          next: "complaint_tia_neutral"
        },
        {
          id: "complaint_tia_bad",
          label: "기억하고 있었으면 왜 아까 말 안 했어?",
          kind: "bad",
          effects: [affection("tia", -1), flag("complaintPartner", "tia"), flag("complaintSolve", "bad")],
          next: "complaint_tia_bad"
        }
      ]
    }
  ),
  scene("complaint_tia_good", "컴플레인 대응: 띠아 좋은 선택", [
    l("player", "띠아가 기억한 게 맞을 거야. 괜찮다면 손님께 확인해줄래?"),
    l("tia", "네. 천천히..."),
    l("tia", "따뜻한 밀크티에 시럽은 적게, 딸기 타르트는 크림을 조금 덜어서... 맞으실까요?"),
    l("guest", "맞아요. 그걸 기억하고 있었어요?"),
    l("tia", "네. 주문하실 때 목소리가... 너무 단 것보다는 부드러운 색을 찾는 것 같아서요."),
    l("guest", "그렇게까지 기억해주셨다니 고마워요."),
    l("tia", "늦게 말씀드려서 죄송해요. 이번엔 정확히 다시 전달하겠습니다."),
    s("띠아의 호감도가 올랐다.")
  ], { next: "complaint_result_gate" }),
  scene("complaint_tia_neutral", "컴플레인 대응: 띠아 보통 선택", [
    l("player", "메모를 제가 보고 확인할게요."),
    l("tia", "네. 여기요."),
    n("플레이어는 메모를 보고 손님에게 원래 주문을 확인한다."),
    l("guest", "네, 맞아요. 기록해두셨군요."),
    l("tia", "기억은 했는데... 말은 신입님이 해주셨네요."),
    l("player", "띠아 덕분에 찾았어요."),
    l("tia", "네. 다음엔 조금 더 직접 말해볼게요."),
    s("호감도 변화는 없다.")
  ], { next: "complaint_result_gate" }),
  scene("complaint_tia_bad", "컴플레인 대응: 띠아 나쁜 선택", [
    l("player", "기억하고 있었으면 왜 아까 말 안 했어?"),
    l("tia", "아..."),
    l("guest", "저기, 너무 몰아붙이진 않으셔도..."),
    n("띠아는 메모를 내려다보지만, 목소리가 잘 나오지 않는다."),
    l("tia", "죄송해요. 제가... 바로 말했어야 했는데."),
    n("결국 플레이어가 주문표와 메모를 함께 확인해 원래 주문을 복원한다."),
    l("tia", "색은 남아 있었는데... 제가 다시 흐리게 만들어버렸네요."),
    s("띠아의 호감도가 내려갔다.")
  ], { next: "complaint_result_gate" }),

  scene("complaint_vanya_gate", "컴플레인 대응: 바냐 준비", [s("바냐가 조용히 손님 옆으로 다가간다.")], {
    branches: [
      { condition: { flagTruthy: "breakTalkVanya" }, next: "complaint_vanya_bonus" },
      { condition: {}, next: "complaint_vanya_plain" }
    ]
  }),
  scene("complaint_vanya_bonus", "컴플레인 대응: 바냐 선행 대사", [
    l("vanya", "오래 봐줄게요. 손님이 말한 것보다, 말하지 못한 쪽도 놓치지 않게.")
  ], { next: "complaint_vanya" }),
  scene("complaint_vanya_plain", "컴플레인 대응: 바냐 선행 대사", [
    l("vanya", "음... 손님은 화난 것보다 지친 것 같아요. 조금 천천히 가도 될까요?")
  ], { next: "complaint_vanya" }),
  scene(
    "complaint_vanya",
    "컴플레인 대응: 바냐와 사과 및 재안내",
    [
      n("바냐는 손님 옆에 조용히 선다. 움직임은 느리지만, 목소리는 평소보다 또렷하다."),
      l("vanya", "기다리는 시간이 너무 선명했을 것 같아요. 죄송합니다."),
      n("손님은 예상치 못한 말에 잠깐 침묵한다."),
      s("바냐와 어떻게 움직일까?")
    ],
    {
      choices: [
        {
          id: "complaint_vanya_good",
          label: "바냐, 손님께 다시 편히 쉬실 수 있게 안내해줄래?",
          kind: "good",
          effects: [affection("vanya", 1), flag("complaintPartner", "vanya"), flag("complaintSolve", "good")],
          next: "complaint_vanya_good"
        },
        {
          id: "complaint_vanya_neutral",
          label: "바냐는 물이랑 자리만 조금 정리해줘. 설명은 내가 할게.",
          kind: "neutral",
          effects: [flag("complaintPartner", "vanya"), flag("complaintSolve", "neutral")],
          next: "complaint_vanya_neutral"
        },
        {
          id: "complaint_vanya_bad",
          label: "바냐는 졸려 보이니까 뒤에 있어.",
          kind: "bad",
          effects: [affection("vanya", -1), flag("complaintPartner", "vanya"), flag("complaintSolve", "bad")],
          next: "complaint_vanya_bad"
        }
      ]
    }
  ),
  scene("complaint_vanya_good", "컴플레인 대응: 바냐 좋은 선택", [
    l("player", "바냐, 손님께 다시 편히 쉬실 수 있게 안내해줄래?"),
    l("vanya", "응. 꿈이 깨졌으면, 다시 조용히 덮어드려야죠."),
    l("vanya", "새 음료는 바로 준비 중이에요. 기다리시는 동안 이쪽 물 먼저 드세요. 그리고 창가 커튼을 조금 내려드릴게요."),
    l("guest", "아... 감사합니다. 사실 오래 기다리다 보니 좀 지쳤어요."),
    l("vanya", "네. 지친 건 화난 것보다 오래 남을 때가 있어요."),
    l("vanya", "신입 씨, 나비가 다시 앉았어요. 괜찮아질 것 같아요."),
    s("바냐의 호감도가 올랐다.")
  ], { next: "complaint_result_gate" }),
  scene("complaint_vanya_neutral", "컴플레인 대응: 바냐 보통 선택", [
    l("player", "바냐는 물이랑 자리만 조금 정리해줘. 설명은 내가 할게."),
    l("vanya", "응. 테이블의 꿈은 제가 정리할게요."),
    n("플레이어는 손님에게 주문 오류와 지연을 설명하고, 바냐는 물컵과 커튼을 조용히 챙긴다."),
    l("guest", "알겠습니다. 확인해주셔서 감사해요."),
    l("vanya", "조금 편해지긴 했어요. 하지만 말 사이에 남은 피곤함은 아직 있어요."),
    s("호감도 변화는 없다.")
  ], { next: "complaint_result_gate" }),
  scene("complaint_vanya_bad", "컴플레인 대응: 바냐 나쁜 선택", [
    l("player", "바냐는 졸려 보이니까 뒤에 있어."),
    l("vanya", "졸려 보이는 건... 맞지만."),
    n("바냐는 한 걸음 물러난다. 플레이어는 절차대로 사과하고 주문을 확인하지만, 손님의 피로한 표정은 쉽게 풀리지 않는다."),
    l("guest", "네. 그냥 새로 가져다주세요."),
    l("vanya", "지친 사람은 빠른 사과보다, 쉬어도 된다는 신호를 먼저 찾을 때가 있어요."),
    s("바냐의 호감도가 내려갔다.")
  ], { next: "complaint_result_gate" }),

  scene("complaint_result_gate", "컴플레인 결과 판정", [s("컴플레인 대응 결과를 확인한다.")], {
    branches: [
      { condition: { any: [{ flagEquals: { complaintOpening: "good" } }, { flagEquals: { complaintSolve: "good" } }] }, next: "complaint_result_success" },
      { condition: { all: [{ flagEquals: { complaintOpening: "bad" } }, { flagEquals: { complaintSolve: "bad" } }] }, next: "complaint_result_failure" },
      { condition: {}, next: "complaint_result_awkward" }
    ]
  }),
  scene("complaint_result_success", "컴플레인 결과: 성공", [
    n("새 음료와 디저트가 손님 테이블에 다시 놓인다. 이번에는 주문 내용이 정확하다."),
    l("guest", "처음엔 조금 속상했는데, 이렇게 다시 확인해주시니까 괜찮아요. 다음엔 먼저 알려주시면 더 좋을 것 같아요."),
    l("player", "네. 기다리시는 동안 먼저 안내드릴 수 있게 더 신경 쓰겠습니다."),
    l("hyejin", "지연 안내는 주문표 옆에 따로 표시하겠습니다."),
    l("leni", "기다림이 길어지면, 장난보다 먼저 설명부터."),
    l("tia", "원래 주문 색... 다음엔 더 빨리 확인할게요."),
    l("vanya", "깨진 꿈은 조용히 다시 덮어드릴게요."),
    s("컴플레인이 부드럽게 해결되었다.")
  ], { next: "complaint_common_end" }),
  scene("complaint_result_awkward", "컴플레인 결과: 어색한 해결", [
    n("새 음료와 디저트는 정확히 다시 제공된다. 손님은 고개를 끄덕이지만, 표정이 완전히 풀리지는 않는다."),
    l("guest", "알겠습니다. 다음부터는 조금 더 신경 써주세요."),
    l("player", "죄송합니다. 더 주의하겠습니다."),
    n("네 메이드는 각자 조용히 고개를 숙인다. 문제는 해결됐지만, 손님이 느낀 기다림의 무게는 조금 남아 있다."),
    s("컴플레인은 해결되었지만, 홀 분위기가 잠시 가라앉았다.")
  ], { next: "complaint_common_end" }),
  scene("complaint_result_failure", "컴플레인 결과: 실패", [
    n("새 음료는 다시 제공되지만, 손님은 더 머무르지 않고 자리에서 일어난다."),
    l("guest", "음료는 됐습니다. 계산만 부탁드릴게요."),
    n("홀 전체가 조용해진다."),
    l("manager", "다들 잠깐만요. 이런 상황에서는 이유보다 불편을 먼저 봐야 해요."),
    l("hyejin", "실수를 바로잡기 전에, 손님의 마음을 놓쳤습니다."),
    l("leni", "웃음으로 넘길 수 없는 순간이었어."),
    l("tia", "기억하고 있어도... 제때 닿지 않으면 흐려지는군요."),
    l("vanya", "꿈이 완전히 깨졌어요."),
    s("컴플레인 대응에 실패했다. 전체 신뢰도가 크게 내려간다.")
  ], { next: "complaint_common_end" }),
  scene("complaint_common_end", "컴플레인 대응: 공통 마무리", [
    n("컴플레인 대응이 끝난 뒤, 홀은 다시 조용해진다. 누가 크게 말하지 않아도, 모두가 방금 일을 마음속으로 되짚고 있다."),
    l("manager", "귀엽게 맞이하는 것도 중요하지만, 불편한 손님을 끝까지 보는 것도 홀의 일이에요."),
    n("플레이어는 고개를 끄덕인다. 오늘 하루가 단순한 체험이 아니라, 누군가의 시간을 맡는 일이라는 감각이 조금 더 선명해진다."),
    n("잠시 후, 창밖의 빛이 낮아진다. 폐점 시간이 가까워지고 있다."),
    s("다음 장면은 폐점 준비와 1:1 대화로 이어진다.")
  ], { next: "closing_intro" }),
  scene("closing_intro", "폐점 준비: 공통 도입", [
    n("마지막 손님이 나가고, 카페 문에 걸린 작은 종이 조용히 흔들린다. 낮 동안 북적이던 홀은 차분한 조명 아래 천천히 가라앉는다."),
    l("manager", "오늘 정말 수고 많았어요. 마감 정리만 끝내면 퇴근이에요."),
    n("혜진은 주문표를 모으고, 레니는 입구 장식을 내린다. 띠아는 메뉴판을 닦고, 바냐는 창가 의자를 밀어 넣는다."),
    l("manager", "처음 온 사람치고는 오래 버텼네요. 누군가와 같이 마감하면 더 빨리 끝날 거예요."),
    s("가장 마음에 남은 메이드와 폐점 정리를 시작한다.")
  ], {
    background: "cafe_hall_evening",
    music: "cafe_evening",
    tags: ["closing"],
    choices: [
      { id: "closing_with_hyejin", label: "혜진과 주문표를 정리한다.", next: "sample_end" },
      { id: "closing_with_leni", label: "레니와 입구 장식을 정리한다.", next: "sample_end" },
      { id: "closing_with_tia", label: "띠아와 메뉴판을 정리한다.", next: "sample_end" },
      { id: "closing_with_vanya", label: "바냐와 창가 좌석을 정리한다.", next: "sample_end" }
    ]
  })
];

const intro = script.scenes.find((item) => item.id === "complaint_intro");
if (!intro) {
  throw new Error("complaint_intro scene not found");
}

intro.choices = (intro.choices || []).map((choice) => ({
  ...choice,
  ...(openingChoices[choice.id] || {})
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
console.log(`Added ${scenesToAdd.length} complaint scenes.`);
