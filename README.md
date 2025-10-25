# Cron Expression Parser

A lightweight CLI tool written in **TypeScript** that parses and expands standard cron expressions.

## 🧰 Features

- Supports 5 standard cron fields (minute, hour, day of month, month, day of week)
- Expands wildcards, steps, lists, and ranges
- Outputs a neatly formatted table
- 100% TypeScript + Jest tests
- No external cron parser libraries

## 🚀 Usage

```bash
git clone <repo>
cd cron-parser
npm install
npm run build
npm start "*/15 0 1,15 * 1-5 /usr/bin/find"
# cron-parser
# cron-parser
# cron-parser
# cron-parser
