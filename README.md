# Maven Project Build Automation

An interactive, beginner-friendly educational web application simulating how Apache Maven automates the Java project build lifecycle.

## Overview
This single-page application is designed for student developers and Java beginners to easily grasp Maven's core concepts:
- **Build Lifecycles & Phases:** Visual representation of `clean`, `validate`, `compile`, `test`, `package`, `verify`, `install`, and `deploy`.
- **Directory Layout Convention:** Conventional structure mapping of where production files, testing files, and build outputs go.
- **Dependency Management:** Code snippets demonstrating `pom.xml` configurations.
- **CLI Commands Cheat Sheet:** Useful Maven commands with quick-copy utilities.
- **Self-Assessment Quiz:** Interactive 5-question evaluation.

## Tech Stack
- **HTML5:** Semantic architecture, accessible forms, and SVG graphics.
- **CSS3:** Custom variable-driven styles, responsive grids, transitions, terminal interface styling.
- **JavaScript (Vanilla):** Dynamic build steps, logging simulation engine, copy helper API, scoring engine. No frameworks or third-party dependencies are required.

## How to Run
Simply open the `index.html` file in any modern web browser.
```bash
# Example
open index.html
```

## Features
- **Real-Time Log Simulation:** Simulates the Maven logs, showing compiling, testing (Surefire plugin output), packaging, local directory repository registration, and Nexus artifact deployment.
- **Dynamic CSS Directory Highlights:** Shows target folder generation in the folder tree viewer immediately after the compiler phase.
