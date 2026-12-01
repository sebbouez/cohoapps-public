---
title: PowerDocs Developers Guide
---

# PowerDocs Developers Guide

Welcome to the PowerDocs Developer Guide. Below is the table of documentation pages.

## Version 26.10.0.0

| Page                                                   | Description                                                                                                         |
|:-------------------------------------------------------|:--------------------------------------------------------------------------------------------------------------------|
| [Overview / Getting Started](_26.10.0.0/index.md)       | Overview of JavaScript extension development, folder layout, `extension.json` manifest, and `index.js` entry point. |
| [ExtensionContext](_26.10.0.0/extensionContext.md)      | Root context object passed to `activate(context)` providing entry points to all extension APIs.                     |
| [Markdown](_26.10.0.0/markdown.md)                      | Register custom Markdown block containers and custom PDF rendering logic.                                           |
| [Editor](_26.10.0.0/editor.md)                          | Register contextual selection actions that appear when highlighting text in the editor.                             |
| [SelectionContext](_26.10.0.0/selectionContext.md)      | Read and modify currently selected editor text with full Undo/Redo integration.                                     |
| [Templates](_26.10.0.0/templates.md)                    | Register reusable document templates and snippets accessible in application menus.                                  |
| [Pipeline](_26.10.0.0/pipeline.md)                      | Intercept and transform the document (`JsDocument`) prior to PDF export or file saving.                             |
| [DocumentDom (`JsDocument`)](_26.10.0.0/documentDom.md) | Structured Document Object Model (DOM) to inspect, query, and modify Markdown content.                              |
| [PdfRenderer](_26.10.0.0/pdfRenderer.md)                | Fluent QuestPDF builder API for constructing custom PDF elements (boxes, badges, columns, etc.).                    |
| [Env](_26.10.0.0/env.md)                                | Host system integration services (external browser launcher, clipboard, diagnostic logging).                        |

## Version 26.9.0.0

| Page                                                   | Description                                                                                                         |
|:-------------------------------------------------------|:--------------------------------------------------------------------------------------------------------------------|
| [Overview / Getting Started](_26.9.0.0/index.md)       | Overview of JavaScript extension development, folder layout, `extension.json` manifest, and `index.js` entry point. |
| [ExtensionContext](_26.9.0.0/extensionContext.md)      | Root context object passed to `activate(context)` providing entry points to all extension APIs.                     |
| [Markdown](_26.9.0.0/markdown.md)                      | Register custom Markdown block containers and custom PDF rendering logic.                                           |
| [Editor](_26.9.0.0/editor.md)                          | Register contextual selection actions that appear when highlighting text in the editor.                             |
| [SelectionContext](_26.9.0.0/selectionContext.md)      | Read and modify currently selected editor text with full Undo/Redo integration.                                     |
| [Templates](_26.9.0.0/templates.md)                    | Register reusable document templates and snippets accessible in application menus.                                  |
| [Pipeline](_26.9.0.0/pipeline.md)                      | Intercept and transform the document (`JsDocument`) prior to PDF export or file saving.                             |
| [DocumentDom (`JsDocument`)](_26.9.0.0/documentDom.md) | Structured Document Object Model (DOM) to inspect, query, and modify Markdown content.                              |
| [PdfRenderer](_26.9.0.0/pdfRenderer.md)                | Fluent QuestPDF builder API for constructing custom PDF elements (boxes, badges, columns, etc.).                    |
| [Env](_26.9.0.0/env.md)                                | Host system integration services (external browser launcher, clipboard, diagnostic logging).                        |
