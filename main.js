const { app, BrowserWindow } = require("electron");
const path = require("path");
const { spawn } = require("child_process");

let springProcess;

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  // Open DevTools for debugging
  win.webContents.openDevTools();

  const reactPath = path.join(__dirname, "../hardware-frontend/dist/index.html");
  console.log("Loading frontend from:", reactPath);

  win.loadFile(reactPath);
}
function startSpringBoot() {
  const jarPath = path.join(__dirname, "../hardware-backend/target/backend.jar");
  console.log("Starting backend JAR:", jarPath);

  springProcess = spawn("java", ["-jar", jarPath]);

  springProcess.stdout.on("data", (data) => {
    console.log("[SPRING]", data.toString());
  });

  springProcess.stderr.on("data", (data) => {
    console.error("[SPRING ERROR]", data.toString());
  });
}

app.whenReady().then(() => {
  startSpringBoot();
  createWindow();
});

app.on("window-all-closed", () => {
  if (springProcess) springProcess.kill();
  app.quit();
});
