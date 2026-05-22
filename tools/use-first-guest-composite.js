const fs = require("fs");
const path = require("path");

const scriptPath = path.resolve(__dirname, "../data/script.sample.json");
const script = JSON.parse(fs.readFileSync(scriptPath, "utf8"));

const targetIds = new Set([
  "first_guest_intro",
  "first_guest_common_end",
  "morning_break_intro"
]);

for (const scene of script.scenes) {
  if (targetIds.has(scene.id)) {
    scene.background = "scene_02_first_guest_all";
  }
}

fs.writeFileSync(scriptPath, `${JSON.stringify(script, null, 2)}\n`, "utf8");
console.log("First guest common scenes now use scene_02_first_guest_all.");
