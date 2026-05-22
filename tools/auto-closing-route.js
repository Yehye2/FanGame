const fs = require("fs");
const path = require("path");

const scriptPath = path.resolve(__dirname, "../data/script.sample.json");
const script = JSON.parse(fs.readFileSync(scriptPath, "utf8"));

const closingIntro = script.scenes.find((scene) => scene.id === "closing_intro");
if (!closingIntro) {
  throw new Error("closing_intro scene not found");
}

closingIntro.choices = undefined;
closingIntro.branches = [
  {
    condition: { closingRoute: "hyejin" },
    next: "closing_hyejin"
  },
  {
    condition: { closingRoute: "leni" },
    next: "closing_leni"
  },
  {
    condition: { closingRoute: "tia" },
    next: "closing_tia"
  },
  {
    condition: { closingRoute: "vanya" },
    next: "closing_vanya"
  },
  {
    condition: {},
    next: "closing_normal"
  }
];

fs.writeFileSync(scriptPath, `${JSON.stringify(script, null, 2)}\n`, "utf8");
console.log("closing_intro now uses automatic route branches.");
