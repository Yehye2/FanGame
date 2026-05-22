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
    background: options.background || "cafe_hall_lunch",
    music: options.music || "cafe_busy",
    tags: options.tags || ["lunch_rush"],
    beats,
    ...(options.choices ? { choices: options.choices } : {}),
    ...(options.next ? { next: options.next } : {}),
    ...(options.branches ? { branches: options.branches } : {})
  };
}

const routeChoices = {
  lunch_help_hyejin: "lunch_rush_hyejin",
  lunch_help_leni: "lunch_rush_leni",
  lunch_help_tia: "lunch_rush_tia",
  lunch_help_vanya: "lunch_rush_vanya"
};

const scenesToAdd = [
  scene(
    "lunch_rush_hyejin",
    "점심 러시: 혜진 주문 응대",
    [
      n("혜진은 세 테이블 사이를 오가며 주문표를 들고 있다. 표정은 침착해 보이려 애쓰지만, 주문표 위의 글씨가 점점 작아지고 있다."),
      l("hyejin", "3번 테이블은 딸기 라떼 둘, 5번 테이블은 밀크티 하나와 타르트... 6번 테이블은..."),
      l("guest", "저희 주문도 같이 부탁드려요."),
      l("guest", "아까 물도 요청드렸는데요."),
      l("hyejin", "네, 네. 잠시만요. 하나씩... 하나씩이면 괜찮습니다."),
      n("혜진이 플레이어를 발견한다."),
      l("hyejin", "신입님. 지금 약간... 운명의 선이 엉켰습니다."),
      s("혜진을 어떻게 도울까?")
    ],
    {
      choices: [
        {
          id: "lunch_hyejin_good",
          label: "테이블 번호부터 하나씩 같이 확인하자.",
          kind: "good",
          effects: [affection("hyejin", 1), flag("lunchPartner", "hyejin"), flag("lunchGood", "hyejin")],
          next: "lunch_rush_hyejin_good"
        },
        {
          id: "lunch_hyejin_neutral",
          label: "주문표 줘, 내가 정리할게.",
          kind: "neutral",
          effects: [flag("lunchPartner", "hyejin")],
          next: "lunch_rush_hyejin_neutral"
        },
        {
          id: "lunch_hyejin_bad",
          label: "괜찮아, 실수해도 귀여우니까.",
          kind: "bad",
          effects: [affection("hyejin", -1), flag("lunchPartner", "hyejin")],
          next: "lunch_rush_hyejin_bad"
        }
      ]
    }
  ),
  scene(
    "lunch_rush_hyejin_good",
    "점심 러시: 혜진 좋은 선택",
    [
      l("player", "테이블 번호부터 하나씩 같이 확인하자. 3번부터."),
      l("hyejin", "3번부터... 네."),
      n("플레이어는 손가락으로 테이블을 하나씩 짚는다."),
      l("hyejin", "3번 테이블, 딸기 라떼 둘. 5번 테이블, 밀크티 하나와 타르트 하나. 6번 테이블, 아이스 아메리카노 하나와 레몬차 하나."),
      l("player", "물 요청은 5번 테이블."),
      l("hyejin", "5번 테이블 물 요청. 확인했습니다."),
      n("혜진은 주문표를 다시 읽고 손님들에게 차례로 복창한다."),
      l("guest", "네, 맞아요."),
      l("hyejin", "감사합니다. 오래 기다리지 않도록 바로 전달하겠습니다."),
      l("hyejin", "혼자였으면 엉킨 선만 보고 있었을 텐데... 같이 보니 순서가 보였습니다."),
      s("혜진의 호감도가 올랐다.")
    ],
    { next: "lunch_rush_crisis" }
  ),
  scene(
    "lunch_rush_hyejin_neutral",
    "점심 러시: 혜진 보통 선택",
    [
      l("player", "주문표 줘, 내가 정리할게."),
      l("hyejin", "아... 네. 부탁드립니다."),
      n("플레이어는 주문표를 받아 테이블별로 다시 적는다. 주문은 빠르게 정리되고 손님들도 큰 불만 없이 기다린다."),
      l("hyejin", "빠르시네요. 저는 아직 저렇게 바로 정리하는 건..."),
      l("player", "다음엔 같이 해봐요."),
      l("hyejin", "네. 다음의 운명은... 조금 덜 기대어보겠습니다."),
      s("호감도 변화는 없다.")
    ],
    { next: "lunch_rush_crisis" }
  ),
  scene(
    "lunch_rush_hyejin_bad",
    "점심 러시: 혜진 나쁜 선택",
    [
      l("player", "괜찮아, 실수해도 귀여우니까."),
      l("hyejin", "귀여운... 문제가 아니라..."),
      n("혜진은 주문표를 다시 보지만, 방금보다 더 긴장한 듯하다."),
      l("hyejin", "죄송합니다. 5번 테이블 주문이..."),
      l("guest", "저희는 타르트가 아니라 푸딩이었어요."),
      l("hyejin", "아. 바로 수정하겠습니다."),
      n("큰 사고는 나지 않지만, 손님 응대가 잠깐 늦어진다."),
      l("hyejin", "실수는 귀여운 장식이 아니에요. 손님에게는 불편이니까요."),
      s("혜진의 호감도가 내려갔다.")
    ],
    { next: "lunch_rush_crisis" }
  ),

  scene(
    "lunch_rush_leni",
    "점심 러시: 레니 단체 손님 응대",
    [
      n("입구에 네 명의 단체 손님이 들어온다. 레니는 기다렸다는 듯 종을 들고 앞으로 나선다."),
      l("leni", "빰빠밤~ 네 분 입장! 쁘띠미뇽 점심 행진대에 합류하신 걸 환영합니다!"),
      l("guest", "우와, 텐션 좋다."),
      l("leni", "텐션만 좋은 게 아니죠. 자리 안내, 메뉴 추천, 귀여움 공급까지 한 번에 갑니다!"),
      n("뒤쪽에도 손님이 들어오고 있다. 레니의 장난은 분위기를 살리지만, 조금만 길어지면 입구가 막힐 것 같다."),
      l("leni", "파트너 후보, 박자 맞출 준비 됐어?"),
      s("레니를 어떻게 도울까?")
    ],
    {
      choices: [
        {
          id: "lunch_leni_good",
          label: "레니의 멘트에 맞장구친 뒤 자연스럽게 자리 안내로 이어간다.",
          kind: "good",
          effects: [affection("leni", 1), flag("lunchPartner", "leni"), flag("lunchGood", "leni")],
          next: "lunch_rush_leni_good"
        },
        {
          id: "lunch_leni_neutral",
          label: "레니와 함께 계속 장난을 이어간다.",
          kind: "neutral",
          effects: [flag("lunchPartner", "leni")],
          next: "lunch_rush_leni_neutral"
        },
        {
          id: "lunch_leni_bad",
          label: "지금 장난칠 시간 없어.",
          kind: "bad",
          effects: [affection("leni", -1), flag("lunchPartner", "leni")],
          next: "lunch_rush_leni_bad"
        }
      ]
    }
  ),
  scene(
    "lunch_rush_leni_good",
    "점심 러시: 레니 좋은 선택",
    [
      l("player", "레니 단장님, 네 분은 중앙 테이블로 행진하면 될까요?"),
      l("leni", "정답! 중앙 4인석으로 달콤하게 전진!"),
      l("player", "이쪽입니다. 메뉴판은 자리에서 바로 준비해드릴게요."),
      n("단체 손님들은 웃으며 중앙 테이블로 이동한다. 레니는 뒤쪽 손님에게도 바로 인사한다."),
      l("leni", "다음 주인님도 어서 오세요! 행진은 계속되지만, 대기 시간은 짧게 줄여드립니다!"),
      l("leni", "좋았어. 장난을 끊은 게 아니라 다음 박자로 넘겼네."),
      s("레니의 호감도가 올랐다.")
    ],
    { next: "lunch_rush_crisis" }
  ),
  scene(
    "lunch_rush_leni_neutral",
    "점심 러시: 레니 보통 선택",
    [
      l("player", "오늘 행진에는 디저트 보급도 포함인가요?"),
      l("leni", "물론이지! 딸기 타르트 부대, 초코 케이크 부대, 전원 대기 중!"),
      n("단체 손님들은 크게 웃는다. 하지만 입구 뒤쪽에서 새 손님이 멈춰 선다."),
      l("vanya", "음... 길이 조금 잠겼어요."),
      l("leni", "앗, 과속했다. 네 분은 중앙 테이블로 빠르게 이동합니다!"),
      n("상황은 곧 정리되지만, 잠깐 대기 줄이 생긴다."),
      l("leni", "재밌었지만, 다음엔 한 박자만 줄이자. 나도 반성."),
      s("호감도 변화는 없다.")
    ],
    { next: "lunch_rush_crisis" }
  ),
  scene(
    "lunch_rush_leni_bad",
    "점심 러시: 레니 나쁜 선택",
    [
      l("player", "지금 장난칠 시간 없어. 바로 안내하자."),
      l("leni", "아."),
      n("레니는 곧바로 종을 내리고 손님들에게 고개를 숙인다."),
      l("leni", "네 분은 중앙 테이블로 안내해드릴게요."),
      l("guest", "아, 네..."),
      n("손님들은 자리에 앉지만, 방금 전의 밝은 분위기는 살짝 가라앉는다."),
      l("leni", "흐름을 챙긴 건 맞는데... 팡파레를 밟고 지나간 느낌이야."),
      s("레니의 호감도가 내려갔다.")
    ],
    { next: "lunch_rush_crisis" }
  ),

  scene(
    "lunch_rush_tia",
    "점심 러시: 띠아 메뉴 추천",
    [
      n("2번 테이블의 손님이 메뉴판을 오래 보고 있다. 손님은 몇 번이나 메뉴를 넘기다가 띠아를 부른다."),
      l("guest", "혹시 견과류가 안 들어가고, 너무 달지 않은 디저트가 있을까요?"),
      l("tia", "네. 견과류가 없는... 너무 달지 않은..."),
      n("띠아는 바로 메뉴를 떠올린 듯하지만, 손님과 눈이 마주치자 목소리가 작아진다."),
      l("tia", "그럼... 아마..."),
      l("guest", "천천히 말씀해주셔도 돼요."),
      n("띠아는 플레이어를 바라본다. 도움을 요청하는 눈빛이다."),
      s("띠아를 어떻게 도울까?")
    ],
    {
      choices: [
        {
          id: "lunch_tia_good",
          label: "띠아가 잘 알고 있어요. 천천히 설명해줄래요?",
          kind: "good",
          effects: [affection("tia", 1), flag("lunchPartner", "tia"), flag("lunchGood", "tia")],
          next: "lunch_rush_tia_good"
        },
        {
          id: "lunch_tia_neutral",
          label: "띠아의 메모를 보고 플레이어가 대신 전부 설명한다.",
          kind: "neutral",
          effects: [flag("lunchPartner", "tia")],
          next: "lunch_rush_tia_neutral"
        },
        {
          id: "lunch_tia_bad",
          label: "빨리 아무거나 추천해줘.",
          kind: "bad",
          effects: [affection("tia", -1), flag("lunchPartner", "tia")],
          next: "lunch_rush_tia_bad"
        }
      ]
    }
  ),
  scene(
    "lunch_rush_tia_good",
    "점심 러시: 띠아 좋은 선택",
    [
      l("player", "띠아가 잘 알고 있어요. 천천히 설명해줄래요?"),
      l("tia", "제가..."),
      l("player", "응. 색을 고르는 것처럼 천천히."),
      n("띠아는 메뉴판 한 페이지를 조심스럽게 편다."),
      l("tia", "그럼... 레몬 크림 푸딩은 괜찮으실 것 같아요. 견과류는 없고, 단맛보다 산뜻한 색이 더 앞에 와요."),
      l("guest", "산뜻한 색이라니 귀엽네요. 그걸로 할게요."),
      l("tia", "네. 알레르기 확인해서 주방에도 다시 전달할게요."),
      l("tia", "이번엔... 색이 손님에게 닿았어요."),
      s("띠아의 호감도가 올랐다.")
    ],
    { next: "lunch_rush_crisis" }
  ),
  scene(
    "lunch_rush_tia_neutral",
    "점심 러시: 띠아 보통 선택",
    [
      l("player", "제가 설명드릴게요. 견과류가 없는 메뉴는 레몬 크림 푸딩이고, 단맛도 강하지 않습니다."),
      l("guest", "좋아요. 그걸로 할게요."),
      l("tia", "맞아요. 그 메뉴가... 제일 괜찮을 것 같았어요."),
      l("player", "띠아가 알려준 덕분이에요."),
      l("tia", "네. 그래도 다음엔 제가 조금 더 빨리 말해볼게요."),
      s("호감도 변화는 없다.")
    ],
    { next: "lunch_rush_crisis" }
  ),
  scene(
    "lunch_rush_tia_bad",
    "점심 러시: 띠아 나쁜 선택",
    [
      l("player", "빨리 아무거나 추천해줘."),
      l("tia", "아무거나..."),
      l("guest", "알레르기가 있어서 아무거나는 조금..."),
      n("띠아의 얼굴이 창백해진다."),
      l("tia", "죄, 죄송해요. 아무거나가 아니라... 확인을..."),
      n("플레이어가 급히 메뉴를 다시 확인해 상황을 수습한다. 손님은 주문하지만 표정에 약간의 불안이 남는다."),
      l("tia", "색을 고르기 전에... 종이가 찢어진 느낌이었어요."),
      s("띠아의 호감도가 내려갔다.")
    ],
    { next: "lunch_rush_crisis" }
  ),

  scene(
    "lunch_rush_vanya",
    "점심 러시: 바냐 좌석 정리",
    [
      n("점심 러시가 깊어지자 대기 손님, 식사 중인 손님, 곧 나갈 손님이 한꺼번에 섞인다. 홀 중앙이 조금씩 막히기 시작한다."),
      n("바냐는 창가 근처에서 눈을 반쯤 감고 있다."),
      l("player", "바냐?"),
      l("vanya", "듣고 있어요."),
      l("player", "뭘요?"),
      l("vanya", "컵 내려놓는 소리, 의자 밀리는 소리, 계산서를 접는 소리. 곧 세 자리가 비어요."),
      l("vanya", "창가는 혼자 온 손님. 중앙은 세 명. 입구 쪽 둘은 아직 기다리는 게 덜 힘들어요."),
      s("바냐의 판단을 어떻게 활용할까?")
    ],
    {
      choices: [
        {
          id: "lunch_vanya_good",
          label: "바냐의 말을 믿고 창가와 중앙 테이블을 나누어 정리한다.",
          kind: "good",
          effects: [affection("vanya", 1), flag("lunchPartner", "vanya"), flag("lunchGood", "vanya")],
          next: "lunch_rush_vanya_good"
        },
        {
          id: "lunch_vanya_neutral",
          label: "눈에 보이는 빈자리부터 손님을 안내한다.",
          kind: "neutral",
          effects: [flag("lunchPartner", "vanya")],
          next: "lunch_rush_vanya_neutral"
        },
        {
          id: "lunch_vanya_bad",
          label: "졸리면 쉬어도 돼요. 제가 할게요.",
          kind: "bad",
          effects: [affection("vanya", -1), flag("lunchPartner", "vanya")],
          next: "lunch_rush_vanya_bad"
        }
      ]
    }
  ),
  scene(
    "lunch_rush_vanya_good",
    "점심 러시: 바냐 좋은 선택",
    [
      l("player", "바냐 말대로 할게요. 창가는 혼자 오신 손님, 중앙은 세 분."),
      l("vanya", "응. 나비가 먼저 가서 기다리고 있어요."),
      n("플레이어가 손님들을 안내하는 사이, 바냐가 말한 순서대로 테이블이 비기 시작한다."),
      l("guest", "생각보다 금방 앉네요."),
      l("vanya", "기다림이 길어지기 전에 꿈을 접어드렸어요."),
      l("player", "정말 그대로 됐네요."),
      l("vanya", "소리가 먼저 알려줬어요. 신입 씨가 믿어줘서 길이 생겼고요."),
      s("바냐의 호감도가 올랐다.")
    ],
    { next: "lunch_rush_crisis" }
  ),
  scene(
    "lunch_rush_vanya_neutral",
    "점심 러시: 바냐 보통 선택",
    [
      l("player", "일단 지금 빈자리부터 안내할게요."),
      l("vanya", "응. 지금 보이는 길도 길이니까요."),
      n("플레이어는 가까운 빈자리부터 손님을 앉힌다. 하지만 곧 중앙 테이블 손님이 일어나며 홀 동선이 겹친다."),
      l("leni", "중앙 잠깐 지나갑니다~ 접시 조심!"),
      l("vanya", "조금 꼬였지만 풀 수 있어요. 다음엔 소리도 같이 들어봐요."),
      s("호감도 변화는 없다.")
    ],
    { next: "lunch_rush_crisis" }
  ),
  scene(
    "lunch_rush_vanya_bad",
    "점심 러시: 바냐 나쁜 선택",
    [
      l("player", "졸리면 쉬어도 돼요. 제가 할게요."),
      l("vanya", "음... 졸린 건 맞지만, 보고 있었어요."),
      n("플레이어는 혼자 손님들을 안내하려 하지만, 곧 빈자리 순서가 맞지 않아 대기 시간이 길어진다."),
      l("guest", "저희보다 뒤에 온 분들이 먼저 앉은 것 같은데요?"),
      l("player", "죄송합니다. 바로 확인하겠습니다."),
      l("vanya", "꿈도 순서가 엉키면 깨기 쉬워요."),
      s("바냐의 호감도가 내려갔다.")
    ],
    { next: "lunch_rush_crisis" }
  ),

  scene(
    "lunch_rush_crisis",
    "점심 러시: 공통 중간 위기",
    [
      n("플레이어가 한쪽 문제를 정리한 직후, 주방 쪽에서 작은 종이 울린다. 디저트 트레이가 예상보다 늦어진다는 신호다."),
      l("hyejin", "디저트 지연... 4번과 7번 테이블에 안내가 필요합니다."),
      l("leni", "대기 손님 분위기는 내가 잡을게. 팡파레 말고 부드러운 버전으로."),
      l("tia", "늦어지는 메뉴 대신 추천할 수 있는 가벼운 디저트가 있어요."),
      l("vanya", "입구 쪽 손님은 중앙보다 창가에 먼저 앉히는 게 덜 피곤할 거예요."),
      n("네 명이 각자의 방식으로 움직인다. 주문표, 대기 줄, 추천 카드, 홀 동선이 한 번에 맞물린다."),
      s("점심 러시에서 좋은 선택을 했다면 추가 반응이 열린다.")
    ],
    {
      branches: [
        { condition: { flagEquals: { lunchGood: "hyejin" } }, next: "lunch_rush_crisis_hyejin" },
        { condition: { flagEquals: { lunchGood: "leni" } }, next: "lunch_rush_crisis_leni" },
        { condition: { flagEquals: { lunchGood: "tia" } }, next: "lunch_rush_crisis_tia" },
        { condition: { flagEquals: { lunchGood: "vanya" } }, next: "lunch_rush_crisis_vanya" },
        { condition: {}, next: "lunch_rush_finish" }
      ]
    }
  ),
  scene(
    "lunch_rush_crisis_hyejin",
    "점심 러시: 혜진 추가 반응",
    [
      l("hyejin", "신입님, 이번엔 제가 먼저 확인했습니다. 4번과 7번, 둘 다 안내하겠습니다."),
      n("혜진은 주문표를 품에 붙이고 곧장 손님들에게 향한다. 아까보다 걸음이 조금 더 분명하다.")
    ],
    { next: "lunch_rush_finish" }
  ),
  scene(
    "lunch_rush_crisis_leni",
    "점심 러시: 레니 추가 반응",
    [
      l("leni", "파트너, 이번엔 장난감 넣어둘 타이밍이지? 대신 미소는 꺼내둘게."),
      n("레니는 평소보다 낮은 목소리로 손님들에게 양해를 구한다. 밝지만, 가볍지는 않다.")
    ],
    { next: "lunch_rush_finish" }
  ),
  scene(
    "lunch_rush_crisis_tia",
    "점심 러시: 띠아 추가 반응",
    [
      l("tia", "제가 추천 카드를 가져올게요. 이번엔... 직접 말해볼 수 있을 것 같아요."),
      n("띠아는 카드를 꼭 쥐고 손님 앞에 선다. 목소리는 작지만, 끝까지 흐려지지 않는다.")
    ],
    { next: "lunch_rush_finish" }
  ),
  scene(
    "lunch_rush_crisis_vanya",
    "점심 러시: 바냐 추가 반응",
    [
      l("vanya", "길은 아직 안 막혔어요. 나비가 지나갈 틈이 남아 있어요."),
      n("바냐가 천천히 손짓하자 손님들의 동선이 이상할 만큼 부드럽게 갈라진다.")
    ],
    { next: "lunch_rush_finish" }
  ),
  scene(
    "lunch_rush_finish",
    "점심 러시: 공통 마무리",
    [
      n("가장 바쁜 시간이 지나가자, 홀에 있던 소리가 조금씩 낮아진다. 손님들의 테이블에는 빈 접시와 반쯤 남은 음료, 웃음소리의 여운이 남아 있다."),
      l("hyejin", "이번엔... 나쁜 징조를 그냥 지나치지 않았어요. 다행입니다."),
      l("leni", "빰빠밤~ 쁘띠미뇽 점심 행진, 성공적으로 종료!"),
      l("tia", "오늘 홀 색이... 마지막엔 조금 따뜻해져서 다행이에요."),
      l("vanya", "음... 나비들이 잠깐 접히는 시간이에요. 3분이면 다시 날 수 있어요..."),
      l("manager", "다들 수고했어요. 오후 손님이 오기 전까지 잠깐 정리하고 쉬어요."),
      s("다음 장면은 오후 쉬는 시간으로 이어진다.")
    ],
    { next: "afternoon_break_intro" }
  ),
  scene(
    "afternoon_break_intro",
    "오후 쉬는 시간: 공통 도입",
    [
      n("점심 러시가 지나가자, 홀은 거짓말처럼 조용해진다. 테이블 위에는 정리해야 할 컵과 메뉴판이 남아 있고, 창가에는 오후 햇빛이 길게 들어온다."),
      l("manager", "다들 잘 버텼어요. 오후 손님이 몰리기 전까지 잠깐 정리하면서 쉬어요."),
      n("혜진은 픽업 카운터 근처에서 컵을 가지런히 맞춘다. 레니는 입구 안내판을 고치고 있다. 띠아는 메뉴판 사이에 작은 추천 카드를 끼워 넣는다. 바냐는 창가 테이블의 냅킨 위치를 조금씩 바꾼다."),
      s("누구에게 말을 걸까?")
    ],
    {
      background: "cafe_hall_afternoon",
      music: "cafe_soft",
      tags: ["afternoon_break"],
      choices: [
        { id: "afternoon_talk_hyejin", label: "혜진과 음료를 정리한다.", next: "sample_end" },
        { id: "afternoon_talk_leni", label: "레니와 안내판을 고친다.", next: "sample_end" },
        { id: "afternoon_talk_tia", label: "띠아와 추천 카드를 쓴다.", next: "sample_end" },
        { id: "afternoon_talk_vanya", label: "바냐와 창가를 정리한다.", next: "sample_end" }
      ]
    }
  )
];

const intro = script.scenes.find((item) => item.id === "lunch_rush_intro");
if (!intro) {
  throw new Error("lunch_rush_intro scene not found");
}

intro.choices = (intro.choices || []).map((choice) => ({
  ...choice,
  next: routeChoices[choice.id] || choice.next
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
console.log(`Added ${scenesToAdd.length} lunch rush scenes.`);
