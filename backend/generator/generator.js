const Log = require("../models/log");

const LEVELS = ["INFO", "WARN", "ERROR"];
const SERVICES = ["auth", "payments", "notifications"];

function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function randomMessage(level, service) {
  const base = {
    INFO: [
      "User logged in",
      "Payment processed",
      "Notification queued",
      "Heartbeat",
    ],
    WARN: ["Slow DB response", "Retrying request", "Rate limit approaching"],
    ERROR: [
      "Unhandled exception",
      "Payment failed",
      "Notification send failed",
      "DB connection error",
    ],
  };
  return `${service.toUpperCase()}: ${
    base[level][Math.floor(Math.random() * base[level].length)]
  }`;
}

let intervalHandle = null;

module.exports.start = async function (io) {
  if (intervalHandle) return;

  intervalHandle = setInterval(async () => {
    try {
      const level = randomChoice(LEVELS);
      const service = randomChoice(SERVICES);
      const log = new Log({
        level,
        service,
        message: randomMessage(level, service),
      });
      const saved = await log.save();
      if (io) io.emit("new_log", saved);
    } catch (err) {
      console.error("generator err", err);
    }
  }, 10 * 1000);
};

module.exports.stop = function () {
  if (intervalHandle) clearInterval(intervalHandle);
};
