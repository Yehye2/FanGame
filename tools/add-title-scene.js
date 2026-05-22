const fs = require("fs");
const path = require("path");

const scriptPath = path.resolve(__dirname, "../data/script.sample.json");
const script = JSON.parse(fs.readFileSync(scriptPath, "utf8"));

script.meta.startScene = "title_screen";

const titleScene = {
  id: "title_screen",
  title: "Petit Mignon",
  background: "scene_00_title",
  music: "cafe_title",
  tags: ["title"],
  beats: [
    {
      type: "system",
      text: "쁘띠미뇽의 하루가 시작됩니다."
    }
  ],
  choices: [
    {
      id: "start_demo",
      label: "시작하기",
      next: "prologue"
    }
  ]
};

script.scenes = script.scenes.filter((scene) => scene.id !== "title_screen");
script.scenes.unshift(titleScene);

fs.writeFileSync(scriptPath, `${JSON.stringify(script, null, 2)}\n`, "utf8");
console.log("Added title_screen scene.");
