#!/usr/bin/env node
import { runRevenueEngineDemo } from "./engine.js";
import { renderDemo } from "./render.js";

const result = runRevenueEngineDemo();

if (process.argv.includes("--json")) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(renderDemo(result));
}
