let D = 100;
function localBrain(x){
  return "Local Brain answer for: " + x;
}
function cloudBrain(x){
  D = D + 1;
  return "Database Brain answer for: " + x + " | D now " + D;
}
function askBrain(x, gamma){
  let beta = betaFn(gamma);
  let mode = modeFn(gamma);
  if(mode === "Cloud") return {mode: mode, answer: cloudBrain(x), D: D};
  if(mode === "Split") return {mode: mode, answer: "Split: " + localBrain(x) + " + " + cloudBrain(x), D: D};
  queueUpdate(10, gamma, 500);
  return {mode: mode, answer: localBrain(x) + " | Queued. Q=" + Q, D: D};
}
