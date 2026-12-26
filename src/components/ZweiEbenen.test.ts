import { expect, test } from "vite-plus/test";
import { check, generate, reason } from "./ZweiEbenen.ts";

const props = {
  aufgaben: [
    { situation: "s", aeusserung: "a", sache: ["1", "2", "3"], beziehung: ["x", "y", "z"], signal: "„schon wieder“" },
  ],
};

test("beide Ebenen müssen passen; die Begründung zeigt das Signal", () => {
  const task = generate(1, props);
  expect(check(task, { sache: 0, beziehung: 0 })).toBe(true);
  expect(check(task, { sache: 0, beziehung: 2 })).toBe(false);
  expect(reason(task, { sache: 0, beziehung: 1 })).toContain("schon wieder");
  expect([...task.folgeSache].sort((a, b) => a - b)).toEqual([0, 1, 2]);
});
