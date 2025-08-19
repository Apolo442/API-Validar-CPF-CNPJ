import { normalizeDigits } from "../utils/normalize.js";

/* Função de calcular os dígitos verificadores */
function computeDV(nums, weights) {
  let sum = 0;
  for (let i = 0; i < weights.length; i++) sum += nums[i] * weights[i];
  const mod = sum % 11;
  return mod < 2 ? 0 : 11 - mod;
}

/* Função de validar CFP */
export function validateCPF(input) {
  const normalized = normalizeDigits(input);
  const issues = [];

  if (!/^\d+$/.test(normalized)) issues.push("NON_NUMERIC");
  if (normalized.length !== 11) issues.push("LENGTH");
  if (/^(\d)\1{10}$/.test(normalized)) issues.push("REPEATED");
  if (issues.length) return { valid: false, normalized, issues };

  const digits = normalized.split("").map((d) => Number(d));
  const dv1 = computeDV(digits.slice(0, 9), [10, 9, 8, 7, 6, 5, 4, 3, 2]);
  const dv2 = computeDV(
    [...digits.slice(0, 9), dv1],
    [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]
  );

  if (dv1 !== digits[9] || dv2 !== digits[10]) {
    issues.push("CHECK_DIGITS");
    return { valid: false, normalized, issues };
  }
  return { valid: true, normalized, issues };
}

/* Função de validar CNPJ */
export function validateCNPJ(input) {
  const normalized = normalizeDigits(input);
  const issues = [];

  if (!/^\d+$/.test(normalized)) issues.push("NON_NUMERIC");
  if (normalized.length !== 14) issues.push("LENGTH");
  if (/^(\d)\1{13}$/.test(normalized)) issues.push("REPEATED");
  if (issues.length) return { valid: false, normalized, issues };

  const digits = normalized.split("").map((d) => Number(d));
  const w1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
  const w2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

  const dv1 = computeDV(digits.slice(0, 12), w1);
  const dv2 = computeDV([...digits.slice(0, 12), dv1], w2);

  if (dv1 !== digits[12] || dv2 !== digits[13]) {
    issues.push("CHECK_DIGITS");
    return { valid: false, normalized, issues };
  }
  return { valid: true, normalized, issues };
}
