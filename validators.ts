import { ParseResult } from '../types/dsa';

export function parseNumberArray(
  raw: string,
  options: { minLen?: number; maxLen?: number; minVal?: number; maxVal?: number } = {}
): ParseResult<number[]> {
  const { minLen = 1, maxLen = 20, minVal = -999, maxVal = 999 } = options;
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: 'Please enter at least one comma- or space-separated integer.' };
  }
  const tokens = trimmed.split(/[\s,]+/).filter(Boolean);
  if (tokens.length < minLen) {
    return { ok: false, error: `Enter at least ${minLen} integer(s).` };
  }
  if (tokens.length > maxLen) {
    return { ok: false, error: `Maximum ${maxLen} elements allowed for clear visualization.` };
  }
  const nums: number[] = [];
  for (const token of tokens) {
    if (!/^-?\d+$/.test(token)) {
      return { ok: false, error: `"${token}" is not a valid integer.` };
    }
    const n = Number(token);
    if (n < minVal || n > maxVal) {
      return { ok: false, error: `Values must be between ${minVal} and ${maxVal}.` };
    }
    nums.push(n);
  }
  return { ok: true, value: nums };
}

export function parseSingleNumber(
  raw: string,
  label = 'Value',
  options: { minVal?: number; maxVal?: number } = {}
): ParseResult<number> {
  const { minVal = -999, maxVal = 999 } = options;
  const trimmed = raw.trim();
  if (!trimmed || !/^-?\d+$/.test(trimmed)) {
    return { ok: false, error: `${label} must be a valid integer.` };
  }
  const val = Number(trimmed);
  if (val < minVal || val > maxVal) {
    return { ok: false, error: `${label} must be between ${minVal} and ${maxVal}.` };
  }
  return { ok: true, value: val };
}

export function parseIndex(raw: string, min: number, max: number): ParseResult<number> {
  const trimmed = raw.trim();
  if (!trimmed || !/^-?\d+$/.test(trimmed)) {
    return { ok: false, error: 'Index must be a valid integer.' };
  }
  const idx = Number(trimmed);
  if (idx < min || idx > max) {
    return { ok: false, error: `Index must be between ${min} and ${max}.` };
  }
  return { ok: true, value: idx };
}
