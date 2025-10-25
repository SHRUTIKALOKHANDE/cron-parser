import { CronField } from "../src/CronField";

describe("CronField", () => {
  it("parses wildcard", () => {
    const field = new CronField({ name: "minute", min: 0, max: 5 }, "*");
    expect(field.parse()).toEqual([0,1,2,3,4,5]);
  });

  it("parses step syntax", () => {
    const field = new CronField({ name: "minute", min: 0, max: 10 }, "*/2");
    expect(field.parse()).toEqual([0,2,4,6,8,10]);
  });

  it("parses list", () => {
    const field = new CronField({ name: "minute", min: 0, max: 59 }, "1,5,10");
    expect(field.parse()).toEqual([1,5,10]);
  });

  it("parses range", () => {
    const field = new CronField({ name: "hour", min: 0, max: 23 }, "2-4");
    expect(field.parse()).toEqual([2,3,4]);
  });
});
