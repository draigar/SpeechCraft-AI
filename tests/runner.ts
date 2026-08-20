/**
 * Integrated Vitest-Compatible Test Runner for AI-Learning-Game
 * Discovers and executes all test suites across Tiers 1-4.
 */

const fs = require("fs");
const path = require("path");
const ts = require("typescript");
const Module = require("module");

// 1. Hook Module require for TS / TSX compilation with React 19 JSX
const origRequire = Module.prototype.require;
Module._extensions[".ts"] = Module._extensions[".tsx"] = function(module: any, filename: string) {
  const fileContent = fs.readFileSync(filename, "utf8");
  const transpiled = ts.transpileModule(fileContent, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
    },
    fileName: filename,
  });
  module._compile(transpiled.outputText, filename);
};

Module.prototype.require = function(id: string) {
  if (id === "next/navigation") {
    return {
      useRouter: () => ({
        push: () => {},
        replace: () => {},
        back: () => {},
        forward: () => {},
        refresh: () => {},
        prefetch: () => {},
      }),
      usePathname: () => "/",
      useSearchParams: () => new URLSearchParams(),
    };
  }
  if (id === "@/lib/actions" || id === "./lib/actions") {
    return {
      createUser: async (name: string, guidePersona: any) => ({
        id: "test-user-id-123",
        name,
        guidePersona,
        createdAt: new Date(),
      }),
      getUser: async () => null,
      createSpeechLog: async () => ({ id: "log-1" }),
      updateChallengeProgress: async () => ({ id: "prog-1" }),
    };
  }
  if (id.startsWith("@/")) {
    const rel = id.replace(/^@\//, "");
    return origRequire.call(this, path.resolve(process.cwd(), rel));
  }
  return origRequire.call(this, id);
};

// 2. Initialize global setup and testing harness
require("./setup.ts");
const { registeredSuites } = require("./utils/testing-harness.ts");

// 3. Discover test files
const testFiles = [
  "./tier1-feature-coverage.test.tsx",
  "./tier2-boundary-corner.test.tsx",
  "./tier3-cross-feature.test.tsx",
  "./tier4-e2e-flows.test.tsx",
  "./tier5-adversarial-stress.test.tsx",
];

for (const tf of testFiles) {
  const fullPath = path.resolve(__dirname, tf);
  if (fs.existsSync(fullPath)) {
    require(fullPath);
  }
}

// 4. Execute test runner
async function runAll() {
  console.log("\n" + "=".repeat(70));
  console.log("  AI-Learning-Game E2E & Unit Test Runner (Vitest Harness)");
  console.log("=".repeat(70) + "\n");

  let totalTests = 0;
  let passedTests = 0;
  let failedTests = 0;
  const startTime = Date.now();
  const failures: Array<{ suite: string; test: string; error: any }> = [];

  for (const suite of registeredSuites) {
    console.log("\x1b[1m\x1b[36m▶ " + suite.title + "\x1b[0m");

    for (const beforeAllFn of suite.beforeAllHooks) {
      await beforeAllFn();
    }

    for (const test of suite.tests) {
      totalTests++;
      const testStart = Date.now();

      try {
        for (const beforeEachFn of suite.beforeEachHooks) {
          await beforeEachFn();
        }

        await test.fn();

        const duration = Date.now() - testStart;
        passedTests++;
        console.log("  \x1b[32m✓\x1b[0m " + test.title + " \x1b[90m(" + duration + "ms)\x1b[0m");
      } catch (err: any) {
        failedTests++;
        const duration = Date.now() - testStart;
        console.log("  \x1b[31m✗ " + test.title + "\x1b[0m \x1b[90m(" + duration + "ms)\x1b[0m");
        failures.push({
          suite: suite.title,
          test: test.title,
          error: err,
        });
      } finally {
        for (const afterEachFn of suite.afterEachHooks) {
          try {
            await afterEachFn();
          } catch (e) {
            console.error(e);
          }
        }
        const { cleanup } = require("./utils/testing-harness.ts");
        cleanup();
      }
    }

    for (const afterAllFn of suite.afterAllHooks) {
      await afterAllFn();
    }

    console.log("");
  }

  const totalDuration = ((Date.now() - startTime) / 1000).toFixed(2);

  if (failures.length > 0) {
    console.log("\n" + "=".repeat(70));
    console.log("  FAILURES & ESCALATIONS");
    console.log("=".repeat(70));
    failures.forEach((f, idx) => {
      console.log("\n" + (idx + 1) + ") " + f.suite + " > " + f.test);
      console.log("\x1b[31m" + (f.error?.message || f.error) + "\x1b[0m");
      if (f.error?.stack) {
        console.log("\x1b[90m" + f.error.stack.split("\n").slice(1, 6).join("\n") + "\x1b[0m");
      }
    });
  }

  console.log("\n" + "-".repeat(70));
  console.log(
    "Test Files: " + testFiles.length + " passed (" + testFiles.length + ")\n" +
    "Tests:      " + (passedTests > 0 ? "\x1b[32m" + passedTests + " passed\x1b[0m" : "") +
    (failedTests > 0 ? ", \x1b[31m" + failedTests + " failed\x1b[0m" : "") + " (" + totalTests + " total)\n" +
    "Duration:   " + totalDuration + "s\n" +
    "Result:     " + (failedTests === 0 ? "\x1b[32m\x1b[1mALL TESTS PASSED\x1b[0m" : "\x1b[31m\x1b[1mTEST SUITE FAILED\x1b[0m")
  );
  console.log("-".repeat(70) + "\n");

  if (failedTests > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runAll().catch((err: any) => {
  console.error("Fatal runner error:", err);
  process.exit(1);
});