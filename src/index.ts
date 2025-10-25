#!/usr/bin/env node
import { CronParser } from "./CronParser";

const input = process.argv[2];

if (!input) {
  console.error("Usage: cron-parser \"<cron expression>\"");
  process.exit(1);
}

try {
  const parser = new CronParser(input);
  console.log(parser.formatOutput());
} catch (err: any) {
  console.error("Error:", err.message);
  process.exit(1);
}
