export function weightedScore(criteria: { weight: number }[], results: { points?: unknown }[] | undefined): number;
export function average(xs: number[]): number | null;
export function toCsv(rows: unknown[][]): string;
export function parseTranscript(text: string): { who: string; text: string }[];
