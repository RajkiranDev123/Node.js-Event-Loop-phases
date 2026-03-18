// Sync code
// Next Tick Queue (process.nextTick)
// Microtask Queue (Promises)
// libuv phase queue (e.g., timers)
// Next Tick Queue again (process.nextTick)
// Microtask Queue again
// (next phase...)
// T P I P  // C C === > phases
// 🟡 Timers → runs setTimeout() and setInterval() callbacks
// 🔵 Pending Callbacks → runs some system-level I/O callbacks (e.g., TCP errors)
// ⚙️ Idle / Prepare → internal phase used by libuv
// 🟢 Poll → runs I/O callbacks like fs.readFile(), network, DB operations
// 🟣 Check → runs setImmediate() callbacks
// 🔴 Close Callbacks → runs socket.on("close") and stream close events
// ⚠️ Between every phase → process.nextTick() (Node.js) runs first, then Promise callbacks (V8)
import fs from "fs";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
console.log("1. Sync start");
// TIMER phase
setTimeout(() => {
  console.log("2. setTimeout (Timers phase)");

  process.nextTick(() => console.log("3. nextTick inside timeout"));
  Promise.resolve().then(() => console.log("4. promise inside timeout"));
}, 0);
// CHECK phase
setImmediate(() => {
  console.log("5. setImmediate (Check phase)");
});
// POLL phase (I/O)
fs.readFile(__filename, () => {
  console.log("6. fs.readFile (Poll phase)");
  process.nextTick(() => console.log("7. nextTick inside I/O"));
  Promise.resolve().then(() => console.log("8. promise inside I/O"));
});
// nextTick (highest priority)
process.nextTick(() => {
  console.log("9. nextTick (global)");
});
// Promise microtask
Promise.resolve().then(() => {
  console.log("10. promise (global)");
});
console.log("11. Sync end");

// 1. Sync start
// 11. Sync end
// 9. nextTick (global)
// 10. promise (global)
// 2. setTimeout (Timers phase)
// 3. nextTick inside timeout
// 4. promise inside timeout
// 6. fs.readFile (Poll phase)
// 7. nextTick inside I/O
// 8. promise inside I/O
// 5. setImmediate (Check phase)
