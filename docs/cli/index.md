---
sidebar_position: 1
title: Overview
---

# CLI Reference

The `quikgif` command-line tool provides full access to QuikGIF's recording, processing, scripting, and MCP server capabilities.

## Installation

```bash
brew install ringo380/tap/quikgif
```

## Commands

| Command | Description |
|---------|-------------|
| [`record`](./record) | Record a window or screen region as a GIF |
| [`process`](./process) | Post-process an existing GIF (resize, speed, idle cushioning) |
| [`script`](./script) | Execute a `.qgif` script for multi-step demo recordings |
| [`mcp-server`](./mcp-commands) | Start the MCP server for AI tool integration |
| [`mcp-install`](./mcp-commands) | Register QuikGIF MCP server with AI tools |
| [`mcp-uninstall`](./mcp-commands) | Remove QuikGIF MCP server from AI tools |
| [`mcp-status`](./mcp-commands) | Show MCP registration status across AI tools |
| [`list-windows`](./list-windows) | List all capturable windows |
| [`benchmark`](./benchmark) | Profile encoding pipeline performance |

## Quick Examples

Record a window for 5 seconds:

```bash
quikgif record --app Terminal --duration 5 -o demo.gif
```

Post-process an existing GIF:

```bash
quikgif process input.gif --max-width 600 --speed 1.5
```

Run a scripted recording:

```bash
quikgif script demo.qgif
```

Check MCP registration:

```bash
quikgif mcp-status
```
