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
    background: options.background || "cafe_hall_afternoon",
    music: options.music || "cafe_soft",
    tags: options.tags || ["afternoon_break"],
    beats,
    ...(options.choices ? { choices: options.choices } : {}),
    ...(options.next ? { next: options.next } : {})
  };
}

const routeChoices = {
  afternoon_talk_hyejin: "afternoon_break_hyejin",
  afternoon_talk_leni: "afternoon_break_leni",
  afternoon_talk_tia: "afternoon_break_tia",
  afternoon_talk_vanya: "afternoon_break_vanya"
};

const scenesToAdd = [
  scene(
    "afternoon_break_hyejin",
    "오후 쉬는 시간: 혜진",
    [
      n("혜진은 컵을 크기별로 나누고 있다. 컵끼리 부딪히는 소리가 날 때마다 살짝 움찔하지만, 곧 다시 정리한다."),
      l("player", "도와드릴게요."),
      l("hyejin", "감사합니다. 컵은 왼쪽부터 작은 순서로... 아, 잠깐. 이건 오른쪽이었네요."),
      n("혜진은 스스로 실수한 걸 알아차리고 작게 숨을 쉰다."),
      l("hyejin", "저는 멋진 메이드와는 조금 거리가 먼 것 같습니다."),
      l("player", "왜 그렇게 생각해요?"),
      l("hyejin", "멋진 메이드는 손님 앞에서 흔들리지 않고, 주문도 한 번에 기억하고, 컵도 소리 없이 놓을 테니까요."),
      l("hyejin", "그래도... 운명이 정해져 있다 해도, 손님이 웃는 쪽으로 조금은 바꿔보고 싶어요."),
      s("혜진에게 뭐라고 답할까?")
    ],
    {
      choices: [
        {
          id: "afternoon_hyejin_good",
          label: "혜진이 다시 해보는 모습도 충분히 멋져요.",
          kind: "good",
          effects: [affection("hyejin", 1), flag("breakTalkHyejin", true)],
          next: "afternoon_break_hyejin_good"
        },
        {
          id: "afternoon_hyejin_neutral",
          label: "오늘 정도면 괜찮았어요.",
          kind: "neutral",
          effects: [],
          next: "afternoon_break_hyejin_neutral"
        },
        {
          id: "afternoon_hyejin_bad",
          label: "완벽한 메이드랑은 확실히 다르긴 하죠.",
          kind: "bad",
          effects: [affection("hyejin", -1)],
          next: "afternoon_break_hyejin_bad"
        }
      ]
    }
  ),
  scene(
    "afternoon_break_hyejin_good",
    "오후 쉬는 시간: 혜진 좋은 선택",
    [
      l("player", "혜진이 다시 해보는 모습도 충분히 멋져요."),
      l("hyejin", "다시 해보는 모습이... 멋지다."),
      l("player", "처음부터 완벽한 것보다, 틀렸을 때 바로잡는 사람이 더 오래 믿음이 가요."),
      n("혜진은 컵 하나를 조심스럽게 내려놓는다. 이번에는 소리가 거의 나지 않는다."),
      l("hyejin", "그렇다면 저는... 아직 멋져질 수 있는 운명인가 봅니다."),
      l("hyejin", "신입님. 혹시 오후에 제가 또 흔들리면, 이번에는 제가 먼저 확인해볼게요. 도망치지는 않겠습니다."),
      s("혜진의 호감도가 올랐다.")
    ],
    { next: "afternoon_break_common_end" }
  ),
  scene(
    "afternoon_break_hyejin_neutral",
    "오후 쉬는 시간: 혜진 보통 선택",
    [
      l("player", "오늘 정도면 괜찮았어요."),
      l("hyejin", "괜찮았다... 네. 나쁘지는 않았다는 뜻이겠죠."),
      n("혜진은 컵을 다시 맞춰 놓는다."),
      l("hyejin", "괜찮음에서 멋짐까지는 아직 멀지만, 그래도 가보겠습니다."),
      s("호감도 변화는 없다.")
    ],
    { next: "afternoon_break_common_end" }
  ),
  scene(
    "afternoon_break_hyejin_bad",
    "오후 쉬는 시간: 혜진 나쁜 선택",
    [
      l("player", "완벽한 메이드랑은 확실히 다르긴 하죠."),
      l("hyejin", "그렇... 죠."),
      l("player", "그래도 노력하면 나아질 거예요."),
      l("hyejin", "네. 노력하겠습니다."),
      n("혜진은 정중히 대답하지만, 컵을 쥔 손에 힘이 들어간다."),
      l("hyejin", "이미 알고 있는 운명이라도, 직접 들으면 조금 더 무겁네요."),
      s("혜진의 호감도가 내려갔다.")
    ],
    { next: "afternoon_break_common_end" }
  ),

  scene(
    "afternoon_break_leni",
    "오후 쉬는 시간: 레니",
    [
      n("레니는 입구 안내판의 리본을 고치고 있다. 평소라면 콧노래라도 부를 법한데, 지금은 조금 조용하다."),
      l("player", "리본이 삐뚤어졌나요?"),
      l("leni", "응. 점심 러시 때 살짝 밀렸나 봐. 안내판도 열심히 일했지."),
      n("레니는 리본을 다시 묶는다."),
      l("leni", "나도 가끔은 무리해서 웃을 때 있어."),
      l("player", "레니도요?"),
      l("leni", "당연하지. 장난감은 망가지면 고치면 되는데, 표정은 가끔 어떻게 고치는지 모르겠더라."),
      l("leni", "그래서 먼저 웃어보는 거야. 누가 같이 웃어주면, 그때는 진짜가 되거든."),
      s("레니에게 뭐라고 답할까?")
    ],
    {
      choices: [
        {
          id: "afternoon_leni_good",
          label: "그럼 오늘은 내가 같이 웃어주는 쪽을 맡을게.",
          kind: "good",
          effects: [affection("leni", 1), flag("breakTalkLeni", true)],
          next: "afternoon_break_leni_good"
        },
        {
          id: "afternoon_leni_neutral",
          label: "레니도 힘들 때가 있군요.",
          kind: "neutral",
          effects: [],
          next: "afternoon_break_leni_neutral"
        },
        {
          id: "afternoon_leni_bad",
          label: "그럼 무리해서 웃지 않으면 되잖아요.",
          kind: "bad",
          effects: [affection("leni", -1)],
          next: "afternoon_break_leni_bad"
        }
      ]
    }
  ),
  scene(
    "afternoon_break_leni_good",
    "오후 쉬는 시간: 레니 좋은 선택",
    [
      l("player", "그럼 오늘은 내가 같이 웃어주는 쪽을 맡을게."),
      l("leni", "오."),
      l("player", "레니가 분위기를 올릴 때, 혼자 무리하지 않게."),
      n("레니는 잠깐 말이 없다가, 곧 평소처럼 씩 웃는다."),
      l("leni", "파트너 후보가 아니라 거의 파트너 발언인데?"),
      l("player", "아직 후보인가요?"),
      l("leni", "빰빠밤~ 심사 중입니다. 근데 방금 점수 꽤 높았어."),
      l("leni", "오후에 분위기 어려워지면, 그 말 기억해도 돼?"),
      s("레니의 호감도가 올랐다.")
    ],
    { next: "afternoon_break_common_end" }
  ),
  scene(
    "afternoon_break_leni_neutral",
    "오후 쉬는 시간: 레니 보통 선택",
    [
      l("player", "레니도 힘들 때가 있군요."),
      l("leni", "그럼. 곰돌이도 솜이 눌릴 때가 있어."),
      n("레니는 리본을 다시 매만진다."),
      l("leni", "그래도 금방 부풀어 오르니까 걱정 마. 빰빠밤은 쉽게 꺼지지 않아."),
      s("호감도 변화는 없다.")
    ],
    { next: "afternoon_break_common_end" }
  ),
  scene(
    "afternoon_break_leni_bad",
    "오후 쉬는 시간: 레니 나쁜 선택",
    [
      l("player", "그럼 무리해서 웃지 않으면 되잖아요."),
      l("leni", "음. 정답 같긴 하네."),
      l("player", "억지로 밝게 구는 것도 힘들 테니까요."),
      n("레니는 안내판을 똑바로 세운다."),
      l("leni", "근데 어떤 웃음은 억지가 아니라 시작 버튼이야. 눌러야 움직이는 장난감도 있거든."),
      l("leni", "설명하기 어렵다. 이건 레니 단장님 숙제로 남겨둘게."),
      s("레니의 호감도가 내려갔다.")
    ],
    { next: "afternoon_break_common_end" }
  ),

  scene(
    "afternoon_break_tia",
    "오후 쉬는 시간: 띠아",
    [
      n("띠아는 작은 추천 카드를 쓰고 있다. 글씨는 아주 작지만, 줄마다 간격이 고르다. 카드 옆에는 색연필이 놓여 있다."),
      l("player", "추천 카드 쓰는 중이에요?"),
      l("tia", "네. 점심 때 손님들이 많이 물어보셔서... 다음엔 조금 덜 기다리게 하고 싶어서요."),
      l("player", "무슨 카드예요?"),
      n("띠아는 카드를 살짝 보여준다."),
      l("tia", "단맛이 약한 메뉴, 알레르기 확인이 필요한 메뉴, 기분이 가라앉았을 때 마시기 좋은 차..."),
      l("tia", "제가 바로 말하지 못해도... 카드에 색을 남겨두면, 언젠가 손님한테 닿을지도 몰라요."),
      s("띠아에게 뭐라고 답할까?")
    ],
    {
      choices: [
        {
          id: "afternoon_tia_good",
          label: "띠아의 말은 작아도 오래 남는 것 같아요.",
          kind: "good",
          effects: [affection("tia", 1), flag("breakTalkTia", true)],
          next: "afternoon_break_tia_good"
        },
        {
          id: "afternoon_tia_neutral",
          label: "글씨가 예쁘네요.",
          kind: "neutral",
          effects: [],
          next: "afternoon_break_tia_neutral"
        },
        {
          id: "afternoon_tia_bad",
          label: "카드보다 직접 말하는 연습이 먼저 아닐까요?",
          kind: "bad",
          effects: [affection("tia", -1)],
          next: "afternoon_break_tia_bad"
        }
      ]
    }
  ),
  scene(
    "afternoon_break_tia_good",
    "오후 쉬는 시간: 띠아 좋은 선택",
    [
      l("player", "띠아의 말은 작아도 오래 남는 것 같아요."),
      l("tia", "오래... 남아요?"),
      l("player", "손님을 기억하고, 카드로 남기고, 다음에 다시 이어지니까요."),
      n("띠아는 색연필을 내려다본다."),
      l("tia", "그럼 제가 너무 늦게 말해도... 완전히 사라지는 건 아니네요."),
      l("player", "응. 오히려 천천히 번지는 색 같아요."),
      l("tia", "천천히 번지는 색... 그 말, 카드 한쪽에 적어둬도 될까요?"),
      s("띠아의 호감도가 올랐다.")
    ],
    { next: "afternoon_break_common_end" }
  ),
  scene(
    "afternoon_break_tia_neutral",
    "오후 쉬는 시간: 띠아 보통 선택",
    [
      l("player", "글씨가 예쁘네요."),
      l("tia", "아... 고마워요. 작게 쓰면 덜 떨려서요."),
      n("띠아는 카드를 정리한다."),
      l("tia", "손님들이 읽기 불편하지 않을 정도로만... 조금씩 크게 써볼게요."),
      s("호감도 변화는 없다.")
    ],
    { next: "afternoon_break_common_end" }
  ),
  scene(
    "afternoon_break_tia_bad",
    "오후 쉬는 시간: 띠아 나쁜 선택",
    [
      l("player", "카드보다 직접 말하는 연습이 먼저 아닐까요?"),
      l("tia", "직접... 말하는 연습."),
      l("player", "결국 손님 응대는 말로 해야 하니까요."),
      n("띠아는 쓰던 카드를 멈춘다."),
      l("tia", "맞는 말이에요. 그런데 저는... 카드가 있어야 말을 시작할 수 있어서."),
      l("tia", "먼저가 뭔지 자꾸 헷갈리네요. 색을 칠해야 말이 나오는 날도 있어서..."),
      s("띠아의 호감도가 내려갔다.")
    ],
    { next: "afternoon_break_common_end" }
  ),

  scene(
    "afternoon_break_vanya",
    "오후 쉬는 시간: 바냐",
    [
      n("바냐는 창가 테이블 위의 냅킨을 조금씩 돌려놓고 있다. 햇빛이 닿는 각도에 따라 그림자가 달라진다."),
      l("player", "냅킨 위치가 중요한가요?"),
      l("vanya", "응. 그림자가 너무 뾰족하면, 앉는 사람이 피곤해 보여요."),
      l("player", "그런 것도 보여요?"),
      l("vanya", "빨리 보면 현실만 보여요. 천천히 보면... 컵 옆의 손, 한숨의 방향, 창밖으로 도망간 마음도 보여요."),
      l("vanya", "저는 느려서 놓치는 것도 있지만, 느려서 남는 것도 있어요."),
      s("바냐에게 뭐라고 답할까?")
    ],
    {
      choices: [
        {
          id: "afternoon_vanya_good",
          label: "바냐는 느린 게 아니라 오래 봐주는 거네요.",
          kind: "good",
          effects: [affection("vanya", 1), flag("breakTalkVanya", true)],
          next: "afternoon_break_vanya_good"
        },
        {
          id: "afternoon_vanya_neutral",
          label: "관찰력이 좋네요.",
          kind: "neutral",
          effects: [],
          next: "afternoon_break_vanya_neutral"
        },
        {
          id: "afternoon_vanya_bad",
          label: "그래도 바쁠 땐 빨리 보는 게 더 중요하지 않아요?",
          kind: "bad",
          effects: [affection("vanya", -1)],
          next: "afternoon_break_vanya_bad"
        }
      ]
    }
  ),
  scene(
    "afternoon_break_vanya_good",
    "오후 쉬는 시간: 바냐 좋은 선택",
    [
      l("player", "바냐는 느린 게 아니라 오래 봐주는 거네요."),
      l("vanya", "오래 봐준다..."),
      l("player", "손님이 말하기 전에 알아차리는 것도, 오래 봐서 가능한 거잖아요."),
      n("바냐는 냅킨을 내려놓고 플레이어를 본다."),
      l("vanya", "그 말은 조금 꿈 같네요. 좋은 쪽으로."),
      l("player", "현실 쪽 사람이 한 말인데요."),
      l("vanya", "그럼 오늘 현실은 꽤 부드럽네요."),
      s("바냐의 호감도가 올랐다.")
    ],
    { next: "afternoon_break_common_end" }
  ),
  scene(
    "afternoon_break_vanya_neutral",
    "오후 쉬는 시간: 바냐 보통 선택",
    [
      l("player", "관찰력이 좋네요."),
      l("vanya", "응. 눈을 반쯤 감으면 더 잘 보일 때도 있어요."),
      n("바냐는 창밖을 본다."),
      l("vanya", "너무 선명한 건 가끔 시끄러우니까요."),
      s("호감도 변화는 없다.")
    ],
    { next: "afternoon_break_common_end" }
  ),
  scene(
    "afternoon_break_vanya_bad",
    "오후 쉬는 시간: 바냐 나쁜 선택",
    [
      l("player", "그래도 바쁠 땐 빨리 보는 게 더 중요하지 않아요?"),
      l("vanya", "빨리 보는 것..."),
      l("player", "점심 때처럼 손님이 많으면요."),
      n("바냐는 냅킨을 움직이던 손을 멈춘다."),
      l("vanya", "맞아요. 빠른 것도 필요해요."),
      l("vanya", "그런데 빠른 사람들 사이에 느린 사람이 하나쯤 있어야, 떨어지는 걸 볼 수 있어요."),
      l("vanya", "뭐... 나비도 가끔은 너무 늦게 도착하니까요."),
      s("바냐의 호감도가 내려갔다.")
    ],
    { next: "afternoon_break_common_end" }
  ),

  scene(
    "afternoon_break_common_end",
    "오후 쉬는 시간: 공통 마무리",
    [
      n("오후의 조용한 시간이 끝나갈 무렵, 창가 쪽 테이블에서 손님이 조심스럽게 손을 든다. 표정은 화났다기보다는 오래 참다가 말을 꺼내는 쪽에 가깝다."),
      l("guest", "저기요. 잠시만 와주실 수 있을까요?"),
      n("홀의 공기가 살짝 달라진다. 네 메이드가 동시에 손님 쪽을 바라본다."),
      l("hyejin", "주문에 문제가 있었을까요..."),
      l("leni", "분위기부터 조심해서 봐야겠네."),
      l("tia", "아까 주문하신 메뉴... 기억나요."),
      l("vanya", "화난 것보다, 지친 목소리예요."),
      s("다음 장면은 오후 이벤트 - 컴플레인 대응으로 이어진다.")
    ],
    { next: "complaint_intro" }
  ),
  scene(
    "complaint_intro",
    "오후 이벤트: 컴플레인 대응 공통 도입",
    [
      n("창가 테이블의 손님은 음료잔을 옆으로 조금 밀어두고 있었다. 목소리는 낮지만, 참아온 불편이 선명하게 묻어난다."),
      l("guest", "죄송한데, 제가 주문한 메뉴랑 조금 다른 것 같아요. 그리고 기다리는 동안 안내도 없어서... 조금 당황했어요."),
      n("주방 전달 과정에서 주문표 확인이 한 번 꼬였고, 점심 러시 때문에 홀에서 안내 타이밍을 놓친 것이 원인인 듯하다."),
      l("manager", "먼저 손님의 불편을 어떻게 받아들일지 정해야 해요."),
      s("컴플레인 대응의 첫 방향을 정하자.")
    ],
    {
      background: "cafe_window_afternoon",
      music: "cafe_tense",
      tags: ["complaint"],
      choices: [
        { id: "complaint_open_good", label: "불편하셨던 점을 먼저 인정하고 사과한다.", next: "sample_end" },
        { id: "complaint_open_neutral", label: "주문 내용을 먼저 다시 확인한다.", next: "sample_end" },
        { id: "complaint_open_bad", label: "바쁜 시간이라 어쩔 수 없었다고 설명한다.", next: "sample_end" }
      ]
    }
  )
];

const intro = script.scenes.find((item) => item.id === "afternoon_break_intro");
if (!intro) {
  throw new Error("afternoon_break_intro scene not found");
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
console.log(`Added ${scenesToAdd.length} afternoon break scenes.`);
