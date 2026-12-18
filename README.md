[![Cypress Tests](https://github.com/beatrizcpts/cypress-automacao-orangehrm/actions/workflows/main.yml/badge.svg)](https://github.com/beatrizcpts/cypress-automacao-orangehrm/actions/workflows/main.yml)
#  End-to-End (E2E) Test Automation with Cypress — OrangeHRM

An End-to-End (E2E) test automation project built with **Cypress** and **JavaScript** to validate core functional workflows of the **OrangeHRM** Human Resource Management system.

* **QA Engineer:** Beatriz Costa Pontes
* **Application Under Test (AUT):** [OrangeHRM Demo](https://orangehrmlive.com)

---

##  Tech Stack & Tools
* **Cypress** (E2E Test Automation Framework)
* **JavaScript (ES6+)**
* **Node.js & npm**

---

##  Automated Test Suites (`cypress/e2e/`)
* **`login.cy.js`** — Authentication validation (valid credentials, required field checks, and logout flows).
* **`ADMIN.cy.js`** — Functional test scenarios for the Administration module.
* **`PIMfuncionarios.cy.js`** — Employee management, search, and filtering workflows (PIM module).

---

##  How to Run the Project Locally

1. **Clone this repository:**
   ```bash
   git clone https://github.com
   ```

2. **Navigate to the project folder and install dependencies:**
   ```bash
   cd cypress-automacao-orangehrm
   npm install
   ```

3. **Run the tests:**
   * **Interactive Mode (Cypress Test Runner UI):**
     ```bash
     npx cypress open
     ```
   * **Headless Mode (CLI execution):**
     ```bash
     npx cypress run
     ```

