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
    tags: options.tags || ["first_guest"],
    beats,
    ...(options.choices ? { choices: options.choices } : {}),
    ...(options.next ? { next: options.next } : {})
  };
}

const scenesToAdd = [
  scene(
    "first_guest_hyejin",
    "첫 손님 응대: 혜진",
    [
      n("혜진은 첫 손님의 주문을 받으며 주문표를 들고 있다. 손님은 음료 두 잔과 디저트 하나를 주문한다. 어렵지는 않은 주문이지만, 혜진은 테이블 번호를 쓰는 순간 살짝 굳는다."),
      l("hyejin", "딸기 라떼 하나, 밀크티 하나, 오늘의 타르트 하나... 테이블은..."),
      n("혜진의 시선이 주문표와 테이블 번호 사이를 오간다."),
      l("hyejin", "불길한 예감이... 아니, 지금은 예감보다 확인이 먼저..."),
      n("혜진이 플레이어를 바라본다."),
      s("혜진에게 어떻게 말할까?")
    ],
    {
      choices: [
        {
          id: "hyejin_confirm_slowly",
          label: "아까처럼 천천히 확인하면 돼요.",
          kind: "good",
          effects: [affection("hyejin", 1)],
          next: "first_guest_hyejin_good"
        },
        {
          id: "hyejin_take_over",
          label: "제가 대신 받을게요.",
          kind: "neutral",
          effects: [],
          next: "first_guest_hyejin_neutral"
        },
        {
          id: "hyejin_retry_later",
          label: "틀리면 다시 받으면 되죠.",
          kind: "bad",
          effects: [affection("hyejin", -1)],
          next: "first_guest_hyejin_bad"
        }
      ]
    }
  ),
  scene(
    "first_guest_hyejin_good",
    "첫 손님 응대: 혜진 좋은 선택",
    [
      l("player", "아까처럼 천천히 확인하면 돼요. 테이블 번호부터요."),
      l("hyejin", "테이블 번호부터..."),
      n("혜진은 숨을 고르고, 손님에게 정중히 고개를 숙인다."),
      l("hyejin", "주인님, 주문 확인 도와드리겠습니다. 3번 테이블, 딸기 라떼 하나, 밀크티 하나, 오늘의 타르트 하나. 맞으실까요?"),
      l("guest", "네, 맞아요."),
      n("혜진의 어깨에서 힘이 조금 빠진다."),
      l("hyejin", "감사합니다. 주문이 어긋나지 않도록 바로 전달하겠습니다."),
      n("혜진은 주문표를 꼭 쥐고 플레이어에게 작게 웃는다."),
      l("hyejin", "방금... 운명이 조금 바로 선 것 같아요."),
      s("혜진의 호감도가 올랐다.")
    ],
    { next: "first_guest_common_end" }
  ),
  scene(
    "first_guest_hyejin_neutral",
    "첫 손님 응대: 혜진 보통 선택",
    [
      l("player", "제가 대신 받을게요."),
      l("hyejin", "아... 네. 부탁드립니다."),
      n("플레이어는 손님의 주문을 다시 확인해 주문표에 적는다. 주문은 문제없이 전달된다."),
      l("guest", "감사합니다."),
      l("hyejin", "다행이에요. 실수는 없었네요."),
      n("혜진은 웃으려 하지만, 주문표에서 쉽게 눈을 떼지 못한다."),
      l("hyejin", "역시 아직은... 제가 감당하기 어려운 운명이었나 봅니다."),
      s("호감도 변화는 없다.")
    ],
    { next: "first_guest_common_end" }
  ),
  scene(
    "first_guest_hyejin_bad",
    "첫 손님 응대: 혜진 나쁜 선택",
    [
      l("player", "틀리면 다시 받으면 되죠. 너무 신경 쓰지 마요."),
      l("hyejin", "다시... 받으면..."),
      n("혜진은 고개를 끄덕이지만 표정이 굳어진다. 손님 앞에서 주문을 다시 읽는 목소리가 작아진다."),
      l("hyejin", "3번 테이블... 딸기 라떼, 밀크티, 오늘의 타르트... 맞으실까요?"),
      l("guest", "네."),
      n("주문은 맞게 들어갔지만, 혜진은 주문표를 한참 내려다본다."),
      l("hyejin", "실수해도 괜찮다는 말이... 가끔은 정말 실수해도 된다는 뜻처럼 들려서 무섭네요."),
      s("혜진의 호감도가 내려갔다.")
    ],
    { next: "first_guest_common_end" }
  ),
  scene(
    "first_guest_leni",
    "첫 손님 응대: 레니",
    [
      n("첫 단체 손님이 들어온다. 레니는 입구에서 작은 종을 흔들며 플레이어에게 윙크한다. 아침에 연습한 환영 멘트를 같이 해보자는 신호다."),
      l("leni", "자, 신입 곰. 첫 무대야. 너무 딱딱하면 곰돌이도 하품한다?"),
      l("guest", "와, 귀엽다."),
      n("레니가 반 박자 먼저 손을 든다."),
      l("leni", "빰빠밤~"),
      s("레니의 환영 멘트에 어떻게 맞출까?")
    ],
    {
      choices: [
        {
          id: "leni_join_and_guide",
          label: "레니의 타이밍에 맞춰 인사한 뒤 자리 안내로 이어간다.",
          kind: "good",
          effects: [affection("leni", 1)],
          next: "first_guest_leni_good"
        },
        {
          id: "leni_plain_guide",
          label: "혼자 평범하게 안내한다.",
          kind: "neutral",
          effects: [],
          next: "first_guest_leni_neutral"
        },
        {
          id: "leni_extend_joke",
          label: "레니와 같이 장난을 길게 이어간다.",
          kind: "bad",
          effects: [affection("leni", -1)],
          next: "first_guest_leni_bad"
        }
      ]
    }
  ),
  scene(
    "first_guest_leni_good",
    "첫 손님 응대: 레니 좋은 선택",
    [
      l("player", "어서 오세요, 주인님. 레니 단장님이 준비한 자리로 안내해드릴게요."),
      l("leni", "오오, 박자 좋고! 골트베르도 합격이래."),
      n("레니는 손님들에게 밝게 웃은 뒤 곧바로 홀 안쪽을 가리킨다."),
      l("leni", "네 분이시죠? 그럼 이야기하기 좋은 중앙 자리로 행진합니다. 왼발, 오른발, 디저트 앞으로!"),
      n("손님들은 웃으며 자리에 앉는다. 뒤쪽 대기 손님도 막히지 않는다."),
      l("leni", "봤지? 장난은 짧고 안내는 빠르게. 이게 레니식 행진이야."),
      s("레니의 호감도가 올랐다.")
    ],
    { next: "first_guest_common_end" }
  ),
  scene(
    "first_guest_leni_neutral",
    "첫 손님 응대: 레니 보통 선택",
    [
      l("player", "어서 오세요. 네 분이시면 중앙 자리로 안내해드리겠습니다."),
      l("leni", "앗, 팡파레 생략?"),
      n("손님들은 무난하게 자리에 앉는다. 홀 흐름은 안정적이지만, 레니가 준비한 환영 멘트는 허공에 남는다."),
      l("leni", "뭐, 안정적인 것도 나쁘진 않지. 근데 첫 무대였는데 조금 아깝다."),
      s("호감도 변화는 없다.")
    ],
    { next: "first_guest_common_end" }
  ),
  scene(
    "first_guest_leni_bad",
    "첫 손님 응대: 레니 나쁜 선택",
    [
      l("player", "빰빠밤~ 오늘의 행진은 디저트 산맥을 넘어갑니다!"),
      l("leni", "오? 신입 곰, 꽤 하는데?"),
      n("둘은 손님들과 잠깐 더 장난을 이어간다. 손님들은 웃지만, 입구 쪽에 다음 손님들이 멈춰 선다."),
      l("vanya", "음... 문 쪽 흐름이 막혔어요."),
      l("tia", "뒤에 손님들이... 기다리고 계세요."),
      n("레니의 웃음이 살짝 멈춘다."),
      l("leni", "아차. 장난감은 제자리에 넣어야 할 때가 있는데."),
      n("레니는 서둘러 손님을 안내하지만, 방금 전의 박자는 조금 흐트러진다."),
      l("leni", "파트너 후보, 다음엔 나까지 같이 말려줘. 나도 가끔 신나면 과속하거든."),
      s("레니의 호감도가 내려갔다.")
    ],
    { next: "first_guest_common_end" }
  ),
  scene(
    "first_guest_tia",
    "첫 손님 응대: 띠아",
    [
      n("단골처럼 보이는 손님이 메뉴판을 천천히 넘긴다. 띠아는 손님을 알아본 듯 작은 메모 카드를 꺼내지만, 바로 말을 걸지는 못한다."),
      l("tia", "저 손님... 지난번엔 딸기 타르트에서 크림을 조금 덜어달라고 하셨어요."),
      l("player", "기억하고 있었군요."),
      l("tia", "네. 오늘은... 조금 피곤한 색이라, 너무 단 것보다는 가벼운 게 좋을 것 같아요."),
      n("띠아는 메모를 플레이어에게 건넨다."),
      s("띠아의 메모를 어떻게 활용할까?")
    ],
    {
      choices: [
        {
          id: "tia_let_recommend",
          label: "메모를 보고 띠아에게 추천을 부탁한다.",
          kind: "good",
          effects: [affection("tia", 1)],
          next: "first_guest_tia_good"
        },
        {
          id: "tia_player_recommend",
          label: "메모만 보고 직접 추천한다.",
          kind: "neutral",
          effects: [],
          next: "first_guest_tia_neutral"
        },
        {
          id: "tia_push_direct",
          label: "직접 말해야죠. 손님 기다리잖아요.",
          kind: "bad",
          effects: [affection("tia", -1)],
          next: "first_guest_tia_bad"
        }
      ]
    }
  ),
  scene(
    "first_guest_tia_good",
    "첫 손님 응대: 띠아 좋은 선택",
    [
      l("player", "띠아가 더 잘 알 것 같아요. 괜찮다면 손님께 추천해줄래요?"),
      l("tia", "제가... 요?"),
      l("player", "천천히 말해도 괜찮아요."),
      n("띠아는 메뉴판을 가슴 가까이 안고 손님에게 다가간다."),
      l("tia", "주, 주인님. 혹시 오늘은... 덜 단 딸기 허브티 세트는 어떠세요? 지난번보다 조금 가벼운 색이라..."),
      l("guest", "어머, 지난번 주문 기억해주신 거예요?"),
      l("tia", "네. 혹시 불편하지 않았다면..."),
      l("guest", "아니요, 고마워요. 그걸로 할게요."),
      n("띠아는 돌아와서 아주 작게 숨을 내쉰다."),
      l("tia", "닿았네요... 작게 말했는데도."),
      s("띠아의 호감도가 올랐다.")
    ],
    { next: "first_guest_common_end" }
  ),
  scene(
    "first_guest_tia_neutral",
    "첫 손님 응대: 띠아 보통 선택",
    [
      l("player", "제가 추천해볼게요."),
      n("플레이어는 메모를 보고 손님에게 덜 단 딸기 허브티 세트를 추천한다. 손님은 만족하며 주문한다."),
      l("guest", "그걸로 주세요."),
      l("tia", "다행이에요. 맞는 색이었나 봐요."),
      l("player", "띠아가 기억해준 덕분이에요."),
      l("tia", "네... 그래도 제가 직접 말했으면 더 좋았을까요?"),
      s("호감도 변화는 없다.")
    ],
    { next: "first_guest_common_end" }
  ),
  scene(
    "first_guest_tia_bad",
    "첫 손님 응대: 띠아 나쁜 선택",
    [
      l("player", "직접 말해야죠. 손님 기다리잖아요."),
      l("tia", "아... 네. 제가..."),
      n("띠아는 손님 앞에 서지만, 목소리가 더 작아진다."),
      l("tia", "저, 저기... 추천은..."),
      l("guest", "네?"),
      n("띠아는 메모 카드를 꼭 쥔다. 결국 플레이어가 옆에서 주문을 정리한다."),
      l("tia", "죄송해요. 색을 고르기도 전에... 손이 떨려서."),
      s("띠아의 호감도가 내려갔다.")
    ],
    { next: "first_guest_common_end" }
  ),
  scene(
    "first_guest_vanya",
    "첫 손님 응대: 바냐",
    [
      n("두 팀의 손님이 거의 동시에 들어온다. 한 명은 조용히 쉬고 싶은 듯 창가를 바라보고, 다른 두 명은 밝게 이야기하며 메뉴판을 찾는다."),
      n("바냐는 눈을 반쯤 감은 채 손님들의 발걸음을 듣는다."),
      l("vanya", "음... 나비가 둘로 갈라졌어요."),
      l("player", "어떻게 안내하면 될까요?"),
      l("vanya", "혼자 온 손님은 창가. 둘이 온 손님은 중앙. 그러면 이야기도, 침묵도 서로 부딪히지 않아요."),
      s("바냐의 안내를 어떻게 받아들일까?")
    ],
    {
      choices: [
        {
          id: "vanya_trust_flow",
          label: "바냐의 안내를 믿고 동선을 나눈다.",
          kind: "good",
          effects: [affection("vanya", 1)],
          next: "first_guest_vanya_good"
        },
        {
          id: "vanya_nearest_first",
          label: "가까운 자리부터 순서대로 안내한다.",
          kind: "neutral",
          effects: [],
          next: "first_guest_vanya_neutral"
        },
        {
          id: "vanya_take_over",
          label: "바냐는 쉬고 있어요. 제가 알아서 할게요.",
          kind: "bad",
          effects: [affection("vanya", -1)],
          next: "first_guest_vanya_bad"
        }
      ]
    }
  ),
  scene(
    "first_guest_vanya_good",
    "첫 손님 응대: 바냐 좋은 선택",
    [
      l("player", "좋아요. 혼자 오신 손님은 창가로, 두 분은 중앙 자리로 안내할게요."),
      l("vanya", "응. 나비도 고개를 끄덕였어요."),
      n("플레이어는 손님들을 나누어 안내한다. 창가에 앉은 손님은 조용히 숨을 돌리고, 중앙에 앉은 두 손님은 편하게 대화를 시작한다."),
      l("guest", "여기 자리 좋네요. 감사합니다."),
      l("vanya", "현실이 조금 덜 시끄러운 자리예요."),
      n("바냐는 플레이어에게 느리게 웃는다."),
      l("vanya", "신입 씨도 이제 조금 보이나 봐요. 자리마다 다른 꿈이 있다는 거."),
      s("바냐의 호감도가 올랐다.")
    ],
    { next: "first_guest_common_end" }
  ),
  scene(
    "first_guest_vanya_neutral",
    "첫 손님 응대: 바냐 보통 선택",
    [
      l("player", "일단 가까운 자리부터 안내할게요."),
      n("플레이어는 손님들을 입구와 가까운 테이블부터 차례대로 앉힌다. 큰 문제는 없지만, 혼자 온 손님은 주변 대화 소리에 조금 피곤한 표정을 짓는다."),
      l("vanya", "틀린 건 아니에요. 그냥... 꿈이 조금 섞였네요."),
      l("player", "다음엔 더 살펴볼게요."),
      l("vanya", "응. 천천히 보면 보여요."),
      s("호감도 변화는 없다.")
    ],
    { next: "first_guest_common_end" }
  ),
  scene(
    "first_guest_vanya_bad",
    "첫 손님 응대: 바냐 나쁜 선택",
    [
      l("player", "바냐는 쉬고 있어요. 제가 알아서 할게요."),
      l("vanya", "음... 쉬는 것처럼 보였나요?"),
      n("플레이어는 빈자리를 빠르게 골라 손님들을 안내한다. 손님들은 앉지만, 홀 중앙 동선이 잠깐 막힌다."),
      l("leni", "앗, 중앙 길 막힌다! 잠깐만 비켜주세요~"),
      n("바냐는 조용히 의자 하나를 옮겨 동선을 다시 만든다."),
      l("vanya", "나비가 말해줬는데... 이번엔 못 들은 걸로 할게요."),
      s("바냐의 호감도가 내려갔다.")
    ],
    { next: "first_guest_common_end" }
  ),
  scene(
    "first_guest_common_end",
    "첫 손님 응대: 공통 마무리",
    [
      n("첫 손님 응대가 끝나고, 홀은 잠깐 안정된다. 플레이어는 카페 일이 단순히 주문을 받고 음료를 전하는 것만은 아니라는 걸 조금씩 느낀다."),
      n("혜진은 주문표를 정리하며 숨을 고르고, 레니는 입구의 종을 다시 맞춘다. 띠아는 메뉴 카드를 가지런히 꽂고, 바냐는 창가의 냅킨을 살짝 돌려놓는다."),
      l("manager", "처음치고는 잘했어요. 하지만 이제부터가 진짜 바쁜 시간이에요."),
      n("카페 바깥으로 점심 손님들이 하나둘 줄을 서기 시작한다."),
      s("다음 장면은 오전 쉬는 시간으로 이어진다.")
    ],
    { next: "morning_break_intro" }
  ),
  scene(
    "morning_break_intro",
    "오전 쉬는 시간: 공통 도입",
    [
      n("첫 손님 응대가 끝나자, 카페에는 잠깐 부드러운 공백이 찾아온다. 컵 부딪히는 소리와 잔잔한 음악만 홀에 남아 있다."),
      l("manager", "점심 전까지 잠깐 여유가 있어요. 한 명씩 5분 정도 쉬어도 괜찮아요."),
      l("leni", "5분 휴식! 짧지만 소중한 곰돌이 정비 시간!"),
      l("hyejin", "그럼 저는 주문표를... 아니, 쉬는 시간에도 주문표를 보면 쉬는 게 아니겠죠."),
      l("tia", "저는 메뉴판만 조금 정리하고..."),
      l("vanya", "음... 5분이면 짧은 꿈 하나 정도는 가능해요."),
      n("플레이어는 홀을 둘러본다. 모두 각자의 자리에서 잠깐 숨을 돌리고 있다."),
      s("누구에게 말을 걸까?")
    ],
    {
      choices: [
        { id: "break_hyejin", label: "혜진에게 말을 건다.", next: "sample_end" },
        { id: "break_leni", label: "레니에게 말을 건다.", next: "sample_end" },
        { id: "break_tia", label: "띠아에게 말을 건다.", next: "sample_end" },
        { id: "break_vanya", label: "바냐에게 말을 건다.", next: "sample_end" }
      ]
    }
  ),
  scene(
    "sample_end",
    "샘플 데이터 끝",
    [
      s("현재 샘플 데이터는 여기까지입니다. 다음 단계에서 오전 쉬는 시간 대본을 이어 붙입니다.")
    ]
  )
];

const existingIds = new Set(script.scenes.map((item) => item.id));
script.scenes = script.scenes.filter((item) => !scenesToAdd.some((sceneItem) => sceneItem.id === item.id));
script.scenes.push(...scenesToAdd);

const duplicated = script.scenes.find((item, index) => script.scenes.findIndex((other) => other.id === item.id) !== index);
if (duplicated) {
  throw new Error(`Duplicated scene id: ${duplicated.id}`);
}

fs.writeFileSync(scriptPath, `${JSON.stringify(script, null, 2)}\n`, "utf8");
console.log(`Added ${scenesToAdd.length} first guest scenes. Previous scene ids: ${existingIds.size}`);
