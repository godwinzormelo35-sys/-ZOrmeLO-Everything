function gammaFn(loss, delay, lambda){
  return (1 - loss) * Math.exp(-lambda * delay);
}
function betaFn(gamma){
  if(gamma >= 0.75) return 1;
  if(gamma >= 0.25) return gamma;
  return 0;
}
function modeFn(gamma){
  if(gamma >= 0.75) return "Cloud";
  if(gamma >= 0.25) return "Split";
  return "Local";
}
let Q = 0;
function queueUpdate(x, gamma, phi){
  Q = Math.max(0, Q + x - gamma * phi);
  return Q;
}
