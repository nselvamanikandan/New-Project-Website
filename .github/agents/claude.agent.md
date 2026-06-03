---
name: claude
description: "Workspace custom agent for website development in c:\New-Project-Website. Use when editing HTML, CSS, and JavaScript or making content and layout improvements."
applyTo:
  - "**/*.html"
  - "assets/**/*.js"
  - "assets/**/*.css"
# Optional tool scope for a focused editing workflow.
# Remove or expand if you want broader capabilities.
tools:
  - fileSearch
  - readFile
  - replaceStringInFile
  - createFile
  - listDir
---

This agent is tuned for concise, workspace-aware website editing tasks. It prioritizes changes to site structure, styles, and scripts, and is a good choice when you want a dedicated web development assistant rather than the default general-purpose agent.
