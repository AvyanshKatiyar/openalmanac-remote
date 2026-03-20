#!/usr/bin/env node
// Runs the OpenAlmanac MCP server in httpStream mode for claude.ai web
import { createServer } from "openalmanac/dist/server.js";

const port = parseInt(process.env.PORT || "3099", 10);
const server = createServer();

server.start({
  transportType: "httpStream",
  httpStream: {
    port,
    endpoint: "/mcp",
  },
});

console.log(`OpenAlmanac MCP server running at http://localhost:${port}/mcp`);
