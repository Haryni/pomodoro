const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const publicDir = path.join(root, "public");
const images = [
  "cute pomodoro pic 1.jpg",
  "cute pomodoro pic 3.jpg",
  "cute pomodoro pic 4.jpg",
  "cute pomodoro pic 4.png",
  "cute pomodoro pic 6.jpg",
  "main page.jpg",
];

images.forEach((name) => {
  const src = path.join(root, name);
  const dest = path.join(publicDir, name);
  if (!fs.existsSync(src)) {
    console.log(`Skipping ${name} — not found in project root`);
    return;
  }
  try {
    fs.renameSync(src, dest);
    console.log(`Moved ${name} -> public/${name}`);
  } catch (err) {
    console.error(`Failed to move ${name}:`, err.message);
  }
});
