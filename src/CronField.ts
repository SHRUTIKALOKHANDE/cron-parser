import { expandRange } from "./utils/rangeUtil";

export interface CronFieldConfig {
  name: string;
  min: number;
  max: number;
}

export class CronField {
  constructor(private config: CronFieldConfig, private expression: string) {}

  parse(): number[] {
    const { min, max } = this.config;
    const expr = this.expression.trim();

    // Wildcard *
    if (expr === "*") return expandRange(min, max);

    // Step syntax */n
    if (expr.startsWith("*/")) {
      const step = parseInt(expr.slice(2), 10);
      return expandRange(min, max, step);
    }

    // Range a-b
    if (expr.includes("-") && !expr.includes(",")) {
      const [start, end] = expr.split("-").map(Number);
      return expandRange(start, end);
    }

    // List a,b,c
    if (expr.includes(",")) {
      return expr.split(",").map(Number);
    }

    // Single number
    const value = parseInt(expr, 10);
    if (!isNaN(value)) return [value];

    throw new Error(`Invalid cron field: ${expr}`);
  }

  toString(): string {
    return this.parse().join(" ");
  }
}
