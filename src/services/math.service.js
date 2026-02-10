import { askAI } from "./ai.service.js";

function fibonacci(n) {
  const res = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    res.push(a);
    [a, b] = [b, a + b];
  }

  return res;
}

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i * i <= num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function primes(arr) {
  return arr.filter(isPrime);
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function hcf(arr) {
  return arr.reduce((acc, val) => gcd(acc, val));
}

function lcmTwo(a, b) {
  return (a * b) / gcd(a, b);
}

function lcm(arr) {
  return arr.reduce((acc, val) => lcmTwo(acc, val));
}

export async function handleBFHL(body) {
  if (body.fibonacci !== undefined) return fibonacci(body.fibonacci);
  if (body.prime !== undefined) return primes(body.prime);
  if (body.lcm !== undefined) return lcm(body.lcm);
  if (body.hcf !== undefined) return hcf(body.hcf);
  if (body.AI !== undefined) return await askAI(body.AI);

  throw new Error("Invalid input");
}
