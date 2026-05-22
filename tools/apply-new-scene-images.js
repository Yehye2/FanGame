const fs = require("fs");
const path = require("path");

const scriptPath = path.resolve(__dirname, "../data/script.sample.json");
const script = JSON.parse(fs.readFileSync(scriptPath, "utf8"));

const backgroundByScene = {
  prologue: "scene_01_morning_all",
  morning_hyejin: "scene_morning_hyejin",
  morning_leni: "scene_morning_leni",
  morning_tia: "scene_morning_tia",
  morning_vanya: "scene_morning_vanya",
  first_guest_intro: "scene_02_first_guest_all",
  first_guest_common_end: "scene_02_first_guest_all",
  morning_break_intro: "scene_03_morning_break_all",
  morning_break_common_end: "scene_03_morning_break_all"
};

for (const scene of script.scenes) {
  if (backgroundByScene[scene.id]) {
    scene.background = backgroundByScene[scene.id];
  }
}

fs.writeFileSync(scriptPath, `${JSON.stringify(script, null, 2)}\n`, "utf8");
console.log("Applied new composite scene images.");
