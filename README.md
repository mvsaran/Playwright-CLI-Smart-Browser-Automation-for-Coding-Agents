# 🚀 Playwright CLI – Smart Browser Automation for Coding Agents

Playwright CLI is a **command-line interface for browser automation** designed specifically for **AI-powered coding agents** like GitHub Copilot, Claude Code, and similar tools. It enables **lightweight, token-efficient automation** without loading heavy browser contexts, making it perfect for modern AI-driven QA workflows.

---

## 📌 What is Playwright CLI?

Playwright CLI provides **direct terminal-based control over browsers** using concise commands. Instead of writing large scripts, you can:

* Open pages
* Interact with UI elements
* Capture screenshots
* Monitor network activity
* Manage sessions

All through simple CLI commands or via AI agents.

---

## ⚖️ Playwright CLI vs MCP

| Feature        | Playwright CLI                 | Playwright MCP                |
| -------------- | ------------------------------ | ----------------------------- |
| Use Case       | Coding agents                  | Autonomous workflows          |
| Efficiency     | ✅ Token-efficient              | ❌ Heavy context               |
| Setup          | ✅ Simple CLI                   | ⚠️ More setup                 |
| State Handling | Session-based                  | Persistent reasoning          |
| Best For       | QA automation, CI, quick flows | Deep exploration, agent loops |

👉 **Use CLI when building scalable QA automation projects with AI.**

---

## 🎯 Key Benefits

### ✅ 1. Token Efficiency (AI-Friendly)

* Minimal commands instead of large scripts
* Perfect for LLM-based automation

### ✅ 2. Faster Test Creation

* No need to write full Playwright code
* Execute flows instantly via CLI

### ✅ 3. Great for AI QA Projects

* Works seamlessly with Copilot / Claude
* Enables **autonomous test execution**

### ✅ 4. Snapshot-Based Debugging

* Each command produces a page snapshot
* Easy element targeting using refs (e.g., `e21`)

### ✅ 5. Multi-Session Support

* Run multiple browser sessions simultaneously
* Ideal for parallel testing

### ✅ 6. Built-in Observability

* Screenshots, tracing, video recording
* Network monitoring

### ✅ 7. CI/CD Ready

* Lightweight and scriptable
* Easily integrates into pipelines

---

## 🧰 Prerequisites

* Node.js **18+**
* Any coding agent (Copilot / Claude / etc.)

---

## ⚙️ Installation

### Global Install

```bash
npm install -g @playwright/cli@latest
playwright-cli --help
```

### Local Install

```bash
npx playwright-cli --help
```

---

## 🧠 Installing Skills (Recommended)

```bash
playwright-cli install --skills
```

Skills help coding agents understand available commands better.

---

## 🚀 First Steps

### Open a Website

```bash
playwright-cli open https://demo.playwright.dev/todomvc/ --headed
```

### Perform Actions

```bash
playwright-cli type "Buy groceries"
playwright-cli press Enter
playwright-cli screenshot
```

---

## 🧪 Example Workflow (Todo App)

```bash
playwright-cli open https://demo.playwright.dev/todomvc/
playwright-cli type "Learn Playwright CLI"
playwright-cli press Enter
playwright-cli check e21
playwright-cli screenshot
```

---

## 🧱 Project Structure (Based on Your Repo)

```
PLAYWRIGHT-CLI/
│
├── .agent/
│   └── skills/playwright-cli/     # Installed CLI skills for AI agents
│
├── .github/
│   └── workflows/
│       └── playwright.yml         # CI/CD pipeline
│
├── tests/
│   ├── example.spec.js
│   ├── login.spec.js
│   ├── parabank-register.spec.js  # Registration test (shown in image)
│   └── todo-add.spec.js
│
├── playwright-report/             # HTML reports
├── test-results/                  # Execution results
├── node_modules/
│
├── package.json
├── playwright.config.js
└── .gitignore
```

---

## 🧪 Example Test (From Your Project)

Your `parabank-register.spec.js` demonstrates:

* Dynamic test data (`Date.now()`)
* Form filling
* UI interaction
* Assertions

### Key Highlights:

* Uses `page.locator()` for element targeting
* Validates successful registration
* Follows real-world E2E flow

---

## 🔧 Core Commands

### Page Interaction

```bash
playwright-cli open <url>
playwright-cli click <ref>
playwright-cli type <text>
playwright-cli fill <ref> <text>
```

### Navigation

```bash
playwright-cli go-back
playwright-cli reload
```

### Screenshots

```bash
playwright-cli screenshot
playwright-cli snapshot
```

### Tabs

```bash
playwright-cli tab-new
playwright-cli tab-list
```

### Network

```bash
playwright-cli network
playwright-cli route <pattern>
```

---

## 📸 Snapshots & Element Targeting

Each command outputs:

* Page URL
* Title
* Element references (e.g., `e15`, `e21`)

Use them like:

```bash
playwright-cli click e15
```

---

## 🧠 Sessions

### Default Behavior

* Session persists during execution
* Lost after browser closes

### Persistent Session

```bash
playwright-cli open https://example.com --persistent
```

### Named Sessions

```bash
playwright-cli -s=qa open https://example.com
playwright-cli list
```

---

## 📊 Monitoring Dashboard

```bash
playwright-cli show
```

Features:

* Live browser preview
* Multi-session view
* Interactive control

---

## ⚙️ Configuration

### Headed Mode

```bash
playwright-cli open https://example.com --headed
```

### Browser Selection

```bash
--browser=chrome
--browser=firefox
--browser=webkit
```

### Config File

```
.playwright/cli.config.json
```

Supports:

* Timeouts
* Network mocks
* Browser settings

---

## 🔄 CI/CD Integration

Example GitHub Actions flow:

```yaml
- name: Install Dependencies
  run: npm install

- name: Run Tests
  run: npx playwright test

- name: Generate Report
  run: npx playwright show-report
```

---

## 🧠 Real-World Use Cases

* AI-driven test automation
* Autonomous QA agents
* Regression testing
* Visual validation
* Network mocking
* Session-based testing

---

## 🚀 Why This Project Matters (Interview Angle)

When explaining your project:

👉 “I built a Playwright-based automation framework enhanced with CLI capabilities for AI agents. It enables token-efficient browser automation, supports dynamic test execution, and integrates with CI/CD pipelines. I also implemented real-world test scenarios like user registration and todo flows with scalable project structure.”

---

## 🔮 Future Enhancements

* AI Test Generator using CLI
* Self-healing selectors
* Autonomous execution planner
* Visual regression integration
* RAG-based test validation

---

## 📚 Quick Reference

| Action      | Command                          |
| ----------- | -------------------------------- |
| Install CLI | `npm install -g @playwright/cli` |
| Open page   | `playwright-cli open <url>`      |
| Click       | `playwright-cli click e15`       |
| Screenshot  | `playwright-cli screenshot`      |
| Snapshot    | `playwright-cli snapshot`        |
| Monitor     | `playwright-cli show`            |

---

## 💡 Final Thought

Playwright CLI is not just a tool — it's a **bridge between AI and automation**, enabling you to build **next-gen QA systems** that are fast, intelligent, and scalable.

---

If you want, I can next:

* Convert this into a **GitHub-ready polished README (with badges + visuals)**
* Add **AI-powered enhancements to your repo**
* Or create a **unique Playwright CLI + AI project (interview-ready)** 🚀
