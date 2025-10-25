import { CronParser } from "../src/CronParser";

describe("CronParser", () => {
  it("formats full cron expression correctly", () => {
    const parser = new CronParser("*/15 0 1,15 * 1-5 /usr/bin/find");
    const output = parser.formatOutput();
    expect(output).toContain("minute");
    expect(output).toContain("day of week");
    expect(output).toContain("/usr/bin/find");
  });
});
