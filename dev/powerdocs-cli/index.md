---
title: PowerDocs CLI Developers Guide
---

# PowerDocs CLI Developers Guide

Welcome to the **PowerDocs CLI** developer documentation. PowerDocs CLI (`powerdocs-cli`) is a standalone, headless
command-line tool built with .NET 10 and Native AOT to compile publication-ready PDF documents from Markdown and YAML
document plans.

### Available Versions

Jump directly to the documentation for your targeted version:

- [Version 26.10.0.0 (Latest)](#version-26.10.0.0)
- [Version 26.9.0.0 (Latest)](#version-26.9.0.0)

---

## Version 26.10.0.0

| Menu / Module                     | Documentation                                                                     | Description                                                                                                                |
|:----------------------------------|:----------------------------------------------------------------------------------|:---------------------------------------------------------------------------------------------------------------------------|
| **CLI Developer Guide**           | [Overview & Getting Started](_26.10.0.0/index.md)                                 | High-performance Native AOT architecture, cold start benchmarks, and plan-driven assembly overview.                        |
| **Command Line Usage**            | [CLI Syntax & Options](_26.10.0.0/index.md#command-line-usage)                    | Command syntax, input/output arguments (`-i`, `-o`), optional theme flags (`--theme`), and exit codes.                     |
| **Document Plan Specification**   | [Document Plan Structure (.yml)](_26.10.0.0/index.md#document-plan-structure-yml) | Complete `.yml` schema reference, item types (`CoverPage`, `Summary`, `ChangeLog`, `Chapter`, `File`), and dynamic tokens. |
| **CI/CD Automation**              | [CI/CD Integration Examples](_26.10.0.0/index.md#cicd-automation-examples)        | Headless pipeline configurations for GitHub Actions, GitLab CI/CD, and automated shell scripts.                            |
| **Troubleshooting & Diagnostics** | [Troubleshooting Guide](_26.10.0.0/index.md#troubleshooting--diagnostics)         | Diagnostic behavior for missing files, invalid YAML configurations, and automated output directory creation.               |

## Version 26.9.0.0

| Menu / Module                     | Documentation                                                                    | Description                                                                                                                |
|:----------------------------------|:---------------------------------------------------------------------------------|:---------------------------------------------------------------------------------------------------------------------------|
| **CLI Developer Guide**           | [Overview & Getting Started](_26.9.0.0/index.md)                                 | High-performance Native AOT architecture, cold start benchmarks, and plan-driven assembly overview.                        |
| **Command Line Usage**            | [CLI Syntax & Options](_26.9.0.0/index.md#command-line-usage)                    | Command syntax, input/output arguments (`-i`, `-o`), optional theme flags (`--theme`), and exit codes.                     |
| **Document Plan Specification**   | [Document Plan Structure (.yml)](_26.9.0.0/index.md#document-plan-structure-yml) | Complete `.yml` schema reference, item types (`CoverPage`, `Summary`, `ChangeLog`, `Chapter`, `File`), and dynamic tokens. |
| **CI/CD Automation**              | [CI/CD Integration Examples](_26.9.0.0/index.md#cicd-automation-examples)        | Headless pipeline configurations for GitHub Actions, GitLab CI/CD, and automated shell scripts.                            |
| **Troubleshooting & Diagnostics** | [Troubleshooting Guide](_26.9.0.0/index.md#troubleshooting--diagnostics)         | Diagnostic behavior for missing files, invalid YAML configurations, and automated output directory creation.               |
