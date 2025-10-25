import { CronField } from "./CronField";

export class CronParser {
  private fields: Record<string, CronField>;

  constructor(private cronExpression: string) {
    const parts = cronExpression.trim().split(/\s+/);
    if (parts.length < 6) {
      throw new Error("Invalid cron expression: must have 5 fields + command");
    }

    const [minute, hour, dayOfMonth, month, dayOfWeek, ...commandParts] = parts;
    const command = commandParts.join(" ");

    this.fields = {
      minute: new CronField({ name: "minute", min: 0, max: 59 }, minute),
      hour: new CronField({ name: "hour", min: 0, max: 23 }, hour),
      dayOfMonth: new CronField({ name: "day of month", min: 1, max: 31 }, dayOfMonth),
      month: new CronField({ name: "month", min: 1, max: 12 }, month),
      dayOfWeek: new CronField({ name: "day of week", min: 0, max: 6 }, dayOfWeek),
    };

    this.fields["command"] = command as any; // store command string
  }

  formatOutput(): string {
    const lines: string[] = [];
    const pad = (str: string) => str.padEnd(14, " ");

    for (const [key, field] of Object.entries(this.fields)) {
      if (key === "command") {
        lines.push(`${pad("command")} ${this.cronExpression.split(/\s+/).slice(5).join(" ")}`);
      } else {
        lines.push(`${pad(field["config"].name)} ${field.toString()}`);
      }
    }

    return lines.join("\n");
  }
}
