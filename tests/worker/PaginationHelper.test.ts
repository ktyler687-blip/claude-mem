import { test, expect, describe, mock } from "bun:test";
import { PaginationHelper } from "../../src/services/worker/PaginationHelper.js";
import { DatabaseManager } from "../../src/services/worker/DatabaseManager.js";

describe("PaginationHelper", () => {
  const dbManagerMock = {
    getSessionStore: () => ({ db: {} })
  } as unknown as DatabaseManager;

  const helper = new PaginationHelper(dbManagerMock);

  describe("stripProjectPaths", () => {
    test("should skip if filePathsStr is null", () => {
      expect((helper as any).stripProjectPaths(null, "my-project")).toBe(null);
    });

    test("should skip if filePathsStr is empty array string", () => {
      expect((helper as any).stripProjectPaths("[]", "my-project")).toBe("[]");
    });

    test("should skip if filePathsStr does not contain the project name", () => {
      const input = JSON.stringify(["src/index.ts", "package.json"]);
      expect((helper as any).stripProjectPaths(input, "my-project")).toBe(input);
    });

    test("should skip stringification if the string contains the project name but no paths were modified", () => {
      const input = JSON.stringify(["src/index-my-project.ts"]);
      expect((helper as any).stripProjectPaths(input, "my-project")).toBe(input);
    });

    test("should correctly strip project paths when they exist", () => {
      const input = JSON.stringify([
        "/Users/dev/my-project/src/index.ts",
        "/Users/dev/my-project/package.json",
        "some-other-path.js"
      ]);
      const expected = JSON.stringify([
        "src/index.ts",
        "package.json",
        "some-other-path.js"
      ]);
      expect((helper as any).stripProjectPaths(input, "my-project")).toBe(expected);
    });

    test("should handle plain string input as-is (error path)", () => {
      const input = "this is just a plain string containing my-project";
      expect((helper as any).stripProjectPaths(input, "my-project")).toBe(input);
    });
  });
});
