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

function scene(id, title, beats, options = {}) {
  return {
    id,
    title,
    background: options.background || "cafe_hall_evening",
    music: options.music || "cafe_evening",
    tags: options.tags || ["closing"],
    beats,
    ...(options.choices ? { choices: options.choices } : {}),
    ...(options.next ? { next: options.next } : {}),
    ...(options.branches ? { branches: options.branches } : {})
  };
}

const closingChoices = {
  closing_with_hyejin: { effects: [flag("closingPartner", "hyejin")], next: "closing_hyejin" },
  closing_with_leni: { effects: [flag("closingPartner", "leni")], next: "closing_leni" },
  closing_with_tia: { effects: [flag("closingPartner", "tia")], next: "closing_tia" },
  closing_with_vanya: { effects: [flag("closingPartner", "vanya")], next: "closing_vanya" }
};

const scenesToAdd = [
  scene(
    "closing_hyejin",
    "폐점 1:1 대화: 혜진",
    [
      n("혜진은 하루 동안 쌓인 주문표를 한 장씩 확인하고 있다. 이미 영업은 끝났지만, 표정은 여전히 진지하다."),
      l("hyejin", "신입님... 오늘 제 운명은 몇 번이나 비틀거렸을까요?"),
      l("player", "많이 바빴죠."),
      l("hyejin", "네. 주문도, 테이블도, 손님의 표정도... 하나라도 놓치면 전부 엉킬 것 같았습니다."),
      n("혜진은 잘못 적었다가 고친 주문표 하나를 집어 든다."),
      l("hyejin", "저는 실수를 안 하는 사람이 되고 싶었습니다. 그런데 오늘은... 실수를 안 하는 것보다, 실수한 뒤에 어떻게 서 있는지가 더 어려웠어요."),
      l("hyejin", "신입님이 보기엔 어땠나요? 저는 오늘, 홀에 있어도 괜찮은 메이드였을까요?"),
      s("혜진에게 뭐라고 답할까?")
    ],
    {
      choices: [
        {
          id: "closing_hyejin_good",
          label: "실수보다 끝까지 책임지려는 게 더 기억에 남아요.",
          kind: "good",
          effects: [flag("hyejinEndingFlag", true)],
          next: "closing_hyejin_good"
        },
        {
          id: "closing_hyejin_neutral",
          label: "오늘은 제가 많이 도와줬으니까요.",
          kind: "neutral",
          effects: [],
          next: "closing_hyejin_neutral"
        },
        {
          id: "closing_hyejin_bad",
          label: "다음엔 실수 좀 줄이면 되죠.",
          kind: "bad",
          effects: [affection("hyejin", -1), flag("hyejinEndingBlocked", true)],
          next: "closing_hyejin_bad"
        }
      ]
    }
  ),
  scene("closing_hyejin_good", "폐점 1:1 대화: 혜진 좋은 선택", [
    l("player", "실수보다 끝까지 책임지려는 게 더 기억에 남아요."),
    l("hyejin", "끝까지..."),
    l("player", "도망치지 않았잖아요. 주문이 꼬여도 다시 확인했고, 손님에게 직접 사과했고, 계속 바로잡으려고 했어요."),
    l("hyejin", "저는 오늘 계속 불길한 예감만 보고 있었는데... 신입님은 그 뒤를 보고 계셨군요."),
    l("player", "불길한 예감을 바꾸려고 하는 혜진을 봤어요."),
    l("hyejin", "그렇게 봐주신다면... 내일의 징조는 조금 덜 두려울 것 같아요."),
    l("hyejin", "신입님. 혹시 내일도 오신다면... 첫 주문표는 같이 확인해주실 수 있을까요?"),
    s("혜진 엔딩 플래그를 획득했다.")
  ], { next: "ending_gate" }),
  scene("closing_hyejin_neutral", "폐점 1:1 대화: 혜진 보통 선택", [
    l("player", "오늘은 제가 많이 도와줬으니까요."),
    l("hyejin", "그렇군요... 오늘의 저는 도움받는 운명이었나 봅니다."),
    l("player", "처음엔 다 그렇죠."),
    l("hyejin", "네. 도움받은 만큼, 다음엔 덜 흔들려야겠습니다."),
    l("hyejin", "오늘 함께해주셔서 감사합니다. 그것만은 정말로요."),
    s("혜진 엔딩 플래그를 얻지 못했다.")
  ], { next: "closing_normal" }),
  scene("closing_hyejin_bad", "폐점 1:1 대화: 혜진 나쁜 선택", [
    l("player", "다음엔 실수 좀 줄이면 되죠."),
    l("hyejin", "네... 다음엔 더 조심할게요."),
    l("player", "너무 걱정하지 말고요."),
    l("hyejin", "걱정하지 않는 법은 아직 잘 모르겠습니다."),
    l("hyejin", "그래도 오늘 배운 건 잊지 않겠습니다. 실수는 줄여야 하고... 줄이지 못하면 누군가 불편해진다는 것도요."),
    s("혜진의 호감도가 내려갔다. 혜진 엔딩에 진입할 수 없다.")
  ], { next: "closing_normal" }),

  scene(
    "closing_leni",
    "폐점 1:1 대화: 레니",
    [
      n("레니는 입구의 리본 장식을 하나씩 풀고 있다. 낮 동안 누구보다 크게 웃던 레니가, 폐점 후에는 조금 조용하다."),
      l("leni", "파트너, 오늘 레니 단장님 데시벨이 너무 높았나?"),
      l("player", "갑자기요?"),
      l("leni", "점심 때도 그렇고, 컴플레인 때도 그렇고. 웃겨야 할 때랑 조용해야 할 때가 다르잖아."),
      l("leni", "나, 밝은 건 자신 있는데... 그 밝음이 가끔 누굴 밀어버리진 않을까 생각할 때가 있어."),
      l("leni", "오늘의 레니는 어땠어? 그냥 시끄러운 곰돌이였어, 아니면 조금은 도움이 됐어?"),
      s("레니에게 뭐라고 답할까?")
    ],
    {
      choices: [
        {
          id: "closing_leni_good",
          label: "네가 분위기를 봐줬기 때문에 손님들이 편해졌어.",
          kind: "good",
          effects: [flag("leniEndingFlag", true)],
          next: "closing_leni_good"
        },
        {
          id: "closing_leni_neutral",
          label: "조금 시끄럽긴 했지만 재밌었어요.",
          kind: "neutral",
          effects: [],
          next: "closing_leni_neutral"
        },
        {
          id: "closing_leni_bad",
          label: "컴플레인 때는 장난치면 안 돼요.",
          kind: "bad",
          effects: [affection("leni", -1), flag("leniEndingBlocked", true)],
          next: "closing_leni_bad"
        }
      ]
    }
  ),
  scene("closing_leni_good", "폐점 1:1 대화: 레니 좋은 선택", [
    l("player", "네가 분위기를 봐줬기 때문에 손님들이 편해졌어."),
    l("leni", "분위기를 봐줬다..."),
    l("player", "그냥 웃긴 게 아니라, 언제 장난을 넣고 언제 낮춰야 하는지 계속 보고 있었잖아."),
    l("leni", "빰빠밤... 그런 말 들으면 내일은 더 멋진 곰돌이 행진을 보여줘야겠는데?"),
    l("player", "무리해서 웃지 않아도 돼요."),
    l("leni", "알아. 그래도 누가 같이 박자 맞춰주면, 웃는 게 진짜가 되거든."),
    l("leni", "파트너 전용 환영 멘트, 내일까지 만들어둘게. 심사 통과 거의 확정이야."),
    s("레니 엔딩 플래그를 획득했다.")
  ], { next: "ending_gate" }),
  scene("closing_leni_neutral", "폐점 1:1 대화: 레니 보통 선택", [
    l("player", "조금 시끄럽긴 했지만 재밌었어요."),
    l("leni", "앗, 역시? 뭐, 재밌었다면 반은 성공인가!"),
    l("player", "손님들도 웃었고요."),
    l("leni", "그럼 됐지. 나머지 반은 다음에 채우면 되고."),
    l("leni", "다음엔 시끄럽지만 말고, 정확히 재밌는 쪽으로 가볼게."),
    s("레니 엔딩 플래그를 얻지 못했다.")
  ], { next: "closing_normal" }),
  scene("closing_leni_bad", "폐점 1:1 대화: 레니 나쁜 선택", [
    l("player", "컴플레인 때는 장난치면 안 돼요."),
    l("leni", "알고 있어, 파트너. 장난감도 던질 타이밍을 틀리면 아픈 법이니까."),
    l("player", "그걸 더 신경 써야 할 것 같아요."),
    l("leni", "응. 더 신경 쓸게. 레니 단장님, 오늘 반성 회의 종료."),
    n("레니는 웃지만, 그 웃음은 낮 동안의 빰빠밤과는 조금 다르다."),
    s("레니의 호감도가 내려갔다. 레니 엔딩에 진입할 수 없다.")
  ], { next: "closing_normal" }),

  scene(
    "closing_tia",
    "폐점 1:1 대화: 띠아",
    [
      n("띠아는 메뉴판을 한 장씩 닦고, 추천 카드를 색깔별로 다시 꽂아두고 있다. 플레이어가 다가가자 살짝 놀라지만, 이번에는 숨지 않는다."),
      l("tia", "혹시... 오늘 제가 고른 색들, 너무 옅지는 않았을까요...?"),
      l("player", "옅다는 건?"),
      l("tia", "제가 말하는 게 느리고 작아서요. 손님에게 닿기 전에 사라지는 색이면 어떡하나 해서..."),
      l("tia", "오늘은 그래도 몇 번 말해봤는데, 아직도 손님 앞에 서면 손이 떨려요."),
      l("tia", "신입님이 보기엔... 제 방식도 홀에 도움이 됐을까요?"),
      s("띠아에게 뭐라고 답할까?")
    ],
    {
      choices: [
        {
          id: "closing_tia_good",
          label: "네가 기억해준 덕분에 손님들이 안심했어.",
          kind: "good",
          effects: [flag("tiaEndingFlag", true)],
          next: "closing_tia_good"
        },
        {
          id: "closing_tia_neutral",
          label: "다음엔 조금 더 크게 말하면 좋을 것 같아요.",
          kind: "neutral",
          effects: [],
          next: "closing_tia_neutral"
        },
        {
          id: "closing_tia_bad",
          label: "말을 안 하면 아무도 몰라요.",
          kind: "bad",
          effects: [affection("tia", -1), flag("tiaEndingBlocked", true)],
          next: "closing_tia_bad"
        }
      ]
    }
  ),
  scene("closing_tia_good", "폐점 1:1 대화: 띠아 좋은 선택", [
    l("player", "네가 기억해준 덕분에 손님들이 안심했어."),
    l("tia", "제가... 기억해서요?"),
    l("player", "응. 주문도, 취향도, 피해야 할 것도. 띠아가 조용히 기억해둔 것들이 필요할 때 손님에게 닿았잖아."),
    l("tia", "그럼... 제가 옅은 색으로 말해도, 닿을 수 있는 거네요."),
    l("player", "오래 남는 색이었어요."),
    l("tia", "내일은... 제가 먼저 보여드릴게요. 아직 작겠지만, 사라지지는 않게."),
    s("띠아 엔딩 플래그를 획득했다.")
  ], { next: "ending_gate" }),
  scene("closing_tia_neutral", "폐점 1:1 대화: 띠아 보통 선택", [
    l("player", "다음엔 조금 더 크게 말하면 좋을 것 같아요."),
    l("tia", "네... 연습해볼게요."),
    l("player", "오늘도 도움은 됐어요."),
    l("tia", "고마워요. 더 크게, 더 또렷하게..."),
    l("tia", "다음엔 색이 조금 더 진해지면 좋겠어요."),
    s("띠아 엔딩 플래그를 얻지 못했다.")
  ], { next: "closing_normal" }),
  scene("closing_tia_bad", "폐점 1:1 대화: 띠아 나쁜 선택", [
    l("player", "말을 안 하면 아무도 몰라요."),
    l("tia", "그렇... 죄송해요."),
    l("player", "좋은 생각이 있어도 전달이 안 되면 아깝잖아요."),
    l("tia", "네. 전달... 해야죠."),
    l("tia", "오늘 적은 색들은... 내일 다시 고쳐볼게요."),
    s("띠아의 호감도가 내려갔다. 띠아 엔딩에 진입할 수 없다.")
  ], { next: "closing_normal" }),

  scene(
    "closing_vanya",
    "폐점 1:1 대화: 바냐",
    [
      n("바냐는 창가 좌석을 천천히 정리하고 있다. 바깥은 어두워졌고, 유리창에는 카페 안의 조명이 부드럽게 비친다."),
      l("vanya", "신입 씨... 오늘 카페는 꿈처럼 시끄러웠는데, 이상하게 따뜻했어요."),
      l("player", "꿈처럼 시끄럽다는 말은 또 처음 들어요."),
      l("vanya", "꿈도 조용하지만은 않아요. 어떤 꿈은 종소리도 나고, 컵 소리도 나고, 누가 웃다가 사과하기도 해요."),
      l("vanya", "저는 느려서, 가끔 홀의 속도에서 조금 떨어져 있는 것 같아요."),
      l("vanya", "신입 씨가 보기엔... 저는 오늘 너무 늦었나요?"),
      s("바냐에게 뭐라고 답할까?")
    ],
    {
      choices: [
        {
          id: "closing_vanya_good",
          label: "네가 느리게 봐줘서 놓치지 않은 것들이 있었어요.",
          kind: "good",
          effects: [flag("vanyaEndingFlag", true)],
          next: "closing_vanya_good"
        },
        {
          id: "closing_vanya_neutral",
          label: "오늘 많이 피곤했죠?",
          kind: "neutral",
          effects: [],
          next: "closing_vanya_neutral"
        },
        {
          id: "closing_vanya_bad",
          label: "다음엔 조금 더 빨리 움직이면 좋겠어요.",
          kind: "bad",
          effects: [affection("vanya", -1), flag("vanyaEndingBlocked", true)],
          next: "closing_vanya_bad"
        }
      ]
    }
  ),
  scene("closing_vanya_good", "폐점 1:1 대화: 바냐 좋은 선택", [
    l("player", "네가 느리게 봐줘서 놓치지 않은 것들이 있었어요."),
    l("vanya", "놓치지 않은 것들..."),
    l("player", "손님이 지친 표정이나, 막히기 전의 동선이나, 조용히 쉬고 싶은 자리 같은 것들요."),
    l("vanya", "음... 그 말, 나비 날개 안쪽처럼 포근하네요. 잠들기 전에 한 번 더 생각할래요."),
    l("player", "내일도 나비가 안내해주나요?"),
    l("vanya", "아마요. 그런데 내일은 신입 씨도 조금 보일 거예요."),
    l("vanya", "이 자리는 비워둘게요. 꿈길 친구 자리."),
    s("바냐 엔딩 플래그를 획득했다.")
  ], { next: "ending_gate" }),
  scene("closing_vanya_neutral", "폐점 1:1 대화: 바냐 보통 선택", [
    l("player", "오늘 많이 피곤했죠?"),
    l("vanya", "조금요... 그래도 괜찮았어요."),
    l("player", "무리하지 마요."),
    l("vanya", "응. 걱정해줘서 고마워요."),
    l("vanya", "오늘은 잘 잘 수 있겠네요. 꿈이 너무 무겁지만 않으면."),
    s("바냐 엔딩 플래그를 얻지 못했다.")
  ], { next: "closing_normal" }),
  scene("closing_vanya_bad", "폐점 1:1 대화: 바냐 나쁜 선택", [
    l("player", "다음엔 조금 더 빨리 움직이면 좋겠어요."),
    l("vanya", "네... 나비가 너무 천천히 날지 않게 말해둘게요."),
    l("player", "바쁠 땐 어쩔 수 없으니까요."),
    l("vanya", "맞아요. 바쁜 꿈에서는 뛰어야 할 때도 있죠."),
    l("vanya", "그럼 오늘 꿈은 여기까지 접을게요."),
    s("바냐의 호감도가 내려갔다. 바냐 엔딩에 진입할 수 없다.")
  ], { next: "closing_normal" }),

  scene("closing_normal", "폐점 1:1 대화: 노멀 루트", [
    n("플레이어는 네 명과 함께 홀 전체를 정리한다. 특별히 한 사람과 오래 남지는 않았지만, 오늘 하루의 조각들이 카페 곳곳에 남아 있다."),
    l("hyejin", "오늘 도와주셔서 감사합니다. 다음엔 주문표를 조금 더 정확히 보겠습니다."),
    l("leni", "신입 곰, 첫날치고는 괜찮았어! 다음엔 팡파레 타이밍도 알려줄게."),
    l("tia", "저기... 오늘 같이 일해서 좋았어요. 조금 긴장했지만요."),
    l("vanya", "좋은 밤 되세요. 꿈이 너무 시끄럽지 않으면 좋겠네요."),
    l("manager", "첫날은 이 정도면 충분해요. 누군가와 더 가까워지는 건, 하루보다 조금 긴 시간이 필요할 때도 있으니까요."),
    s("노멀 엔딩 조건을 충족했다.")
  ], { next: "ending_normal" }),
  scene("ending_gate", "엔딩 판정", [s("폐점 대화 결과를 바탕으로 최종 엔딩을 판정한다.")], {
    branches: [
      {
        condition: { all: [{ flagEquals: { closingPartner: "hyejin" } }, { flagTruthy: "hyejinEndingFlag" }, { affectionAtLeast: { target: "hyejin", value: 4 } }] },
        next: "ending_hyejin"
      },
      {
        condition: { all: [{ flagEquals: { closingPartner: "leni" } }, { flagTruthy: "leniEndingFlag" }, { affectionAtLeast: { target: "leni", value: 4 } }] },
        next: "ending_leni"
      },
      {
        condition: { all: [{ flagEquals: { closingPartner: "tia" } }, { flagTruthy: "tiaEndingFlag" }, { affectionAtLeast: { target: "tia", value: 4 } }] },
        next: "ending_tia"
      },
      {
        condition: { all: [{ flagEquals: { closingPartner: "vanya" } }, { flagTruthy: "vanyaEndingFlag" }, { affectionAtLeast: { target: "vanya", value: 4 } }] },
        next: "ending_vanya"
      },
      { condition: {}, next: "ending_normal" }
    ]
  }),

  scene("ending_hyejin", "혜진 엔딩: 내일의 징조는 함께", [
    n("카페 문 밖으로 나오자 밤공기가 조금 차갑다. 플레이어가 마지막으로 인사를 하려는 순간, 혜진이 조심스럽게 따라 나온다."),
    l("hyejin", "신입님, 잠시만요."),
    n("혜진은 손에 작은 주문표 묶음을 들고 있다. 맨 위에는 고양이 발자국 스티커가 붙어 있다."),
    l("player", "아직 정리할 게 남았나요?"),
    l("hyejin", "아니요. 이건... 내일의 첫 주문표입니다."),
    l("hyejin", "오늘 신입님이 해주신 말을 적어두었습니다. 천천히 확인하면 괜찮다."),
    l("hyejin", "오늘 알았습니다. 흔들리는 것과 도망치는 건 다르다는 걸요."),
    l("player", "혜진은 도망치지 않았어요."),
    l("hyejin", "그러니 내일의 징조도... 가능하다면 함께 확인해주실래요?"),
    l("player", "좋아요. 첫 주문부터 같이 봐요."),
    l("hyejin", "그렇다면 내일의 운명은 오늘보다 조금 다정하겠네요."),
    s("혜진 엔딩: 내일의 징조는 함께")
  ], { next: "demo_end" }),
  scene("ending_leni", "레니 엔딩: 파트너 전용 팡파레", [
    n("폐점 후 카페 입구의 조명이 하나씩 꺼진다. 레니는 안내판 뒤쪽에서 뭔가를 끄적이고 있다."),
    l("player", "뭐 하고 있어요?"),
    l("leni", "비밀 작업. 레니 단장님의 특급 작전은 원래 마지막에 공개되는 법이지."),
    n("안내판 뒷면에는 삐뚤빼뚤하지만 힘찬 글씨가 적혀 있다. 파트너 전용 환영 멘트 제작 중!"),
    l("player", "정말 만들고 있었네요."),
    l("leni", "당연하지. 오늘 파트너가 박자를 꽤 잘 맞췄거든."),
    l("leni", "빰빠밤... 은 마음속으로만."),
    l("player", "오늘은 조용한 팡파레네요."),
    l("leni", "응. 오늘 배웠거든. 큰 소리만 행진은 아니더라."),
    l("leni", "내일도 같이 웃자. 억지로 말고, 진짜로."),
    s("레니 엔딩: 파트너 전용 팡파레")
  ], { next: "demo_end" }),
  scene("ending_tia", "띠아 엔딩: 옅은 색의 추천 카드", [
    n("폐점 후, 메뉴판 보관장 앞에는 작은 조명 하나만 남아 있다. 띠아는 마지막 추천 카드를 메뉴판 사이에 끼워 넣다가 플레이어를 부른다."),
    l("tia", "저기... 신입님."),
    n("띠아는 작은 카드를 두 손으로 내민다. 카드에는 연한 색연필로 그린 리본과 찻잔이 있다."),
    l("player", "추천 카드예요?"),
    l("tia", "네. 그런데 손님용은 아니고... 신입님용이에요."),
    n("카드에는 이렇게 적혀 있다. 처음 온 날, 같이 있어줘서 고마웠던 사람. 너무 달지 않고, 오래 따뜻한 차 추천."),
    l("tia", "오늘 제가 말한 것들이 작았는데도, 신입님이 자꾸 들어주셔서... 사라지지 않았어요."),
    l("player", "띠아의 말은 오래 남는 색이었어요."),
    l("tia", "내일 오시면, 제가 먼저 추천해볼게요. 작게 말해도... 들어주실 거죠?"),
    l("player", "물론이죠."),
    l("tia", "그럼 내일의 색은 조금 덜 무서울 것 같아요."),
    s("띠아 엔딩: 옅은 색의 추천 카드")
  ], { next: "demo_end" }),
  scene("ending_vanya", "바냐 엔딩: 창가 자리의 꿈길 친구", [
    n("폐점 후의 창가 자리는 조용하다. 바깥 거리의 불빛이 유리창 위에서 천천히 번지고, 테이블 위에는 깃털 모양으로 접힌 냅킨 하나가 놓여 있다."),
    l("vanya", "신입 씨, 이 자리요."),
    l("player", "꿈길 친구 자리라고 했던 자리죠?"),
    l("vanya", "응. 오늘 비워두기로 했어요."),
    l("player", "손님이 없는데도요?"),
    l("vanya", "자리는 비어 있어도, 의미는 앉아 있을 수 있어요."),
    l("vanya", "오늘 신입 씨는 현실 쪽 사람인 줄 알았는데, 가끔 꿈 쪽도 봤어요."),
    l("player", "바냐가 안내해줘서요."),
    l("vanya", "내일도 와요. 꿈이 너무 길어지지 않게, 깨워줄 사람도 필요하니까."),
    l("player", "바냐가 자면 제가 깨워줘야겠네요."),
    l("vanya", "음... 그건 좋은 꿈이네요."),
    s("바냐 엔딩: 창가 자리의 꿈길 친구")
  ], { next: "demo_end" }),
  scene("ending_normal", "노멀 엔딩: 쁘띠미뇽의 첫 하루", [
    n("폐점 후, 플레이어는 카페 문 앞에 선다. 오늘 하루는 생각보다 길었고, 생각보다 많은 일이 있었다."),
    l("hyejin", "오늘의 실수들은... 내일의 확인표로 만들겠습니다."),
    l("leni", "신입 곰, 다음엔 팡파레 타이밍 놓치지 마!"),
    l("tia", "다음에 오시면... 추천 카드 하나 보여드릴게요."),
    l("vanya", "좋은 밤 되세요. 꿈이 너무 시끄럽지 않으면 좋겠네요."),
    l("manager", "첫날은 누구와 가까워졌는지보다, 이곳의 하루를 끝까지 봤다는 게 중요해요."),
    n("카페 문이 닫히고, 안쪽에서 네 명의 목소리가 희미하게 들린다."),
    l("leni", "빰빠밤은 내일 아침까지 보관!"),
    l("hyejin", "주문표도 보관했습니다."),
    l("tia", "색연필도..."),
    l("vanya", "나비도 자러 가요."),
    s("노멀 엔딩: 쁘띠미뇽의 첫 하루")
  ], { next: "demo_end" }),
  scene("demo_end", "데모 종료", [
    s("오늘의 근무가 끝났습니다."),
    s("당신의 선택은 누군가의 하루에 작은 흔적을 남겼습니다."),
    s("쁘띠미뇽은 내일도 문을 엽니다.")
  ], {
    background: "cafe_entrance_night",
    music: "cafe_ending",
    tags: ["ending"]
  })
];

const intro = script.scenes.find((item) => item.id === "closing_intro");
if (!intro) {
  throw new Error("closing_intro scene not found");
}

intro.choices = (intro.choices || []).map((choice) => ({
  ...choice,
  ...(closingChoices[choice.id] || {})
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
console.log(`Added ${scenesToAdd.length} closing and ending scenes.`);
