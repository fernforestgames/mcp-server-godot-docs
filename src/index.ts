#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import "./config.js"; // Validate configuration on startup
import { searchGodotDocs } from "./handlers/tools/search-docs.js";
import { getGodotClass } from "./handlers/tools/get-class.js";

const server = new McpServer({
  name: "mcp-server-godot-docs",
  version: "0.4.0",
});

// Documentation search tools
server.registerTool("search_godot_docs",
  {
    title: "Search Godot Documentation",
    description: "Search the Godot engine documentation for classes, methods, properties, signals, and constants. On first use, downloads docs matching your Godot version.",
    inputSchema: {
      query: z.string().describe("Search query (class name, method name, or keyword)"),
      limit: z.number().default(10).describe("Maximum number of results to return")
    }
  },
  searchGodotDocs
);

server.registerTool("get_godot_class",
  {
    title: "Get Godot Class Documentation",
    description: "Get the full documentation for a specific Godot class, including all methods, properties, signals, and constants.",
    inputSchema: {
      className: z.string().describe("Exact class name (e.g., 'RigidBody3D', 'Node', 'Control')")
    }
  },
  getGodotClass
);

// Start receiving messages on stdin and sending messages on stdout
const transport = new StdioServerTransport();
await server.connect(transport);
