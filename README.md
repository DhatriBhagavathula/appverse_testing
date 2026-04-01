# 🚀 Appverse Automation Testing Framework

This project demonstrates the design and implementation of an end-to-end automation testing framework for the Appverse platform using WebdriverIO and TypeScript.

---

## 📌 Overview

The framework automates key workflows such as login, dashboard navigation, card creation, folder management, and form builder operations.

It follows industry best practices like Page Object Model (POM), modular design, and reusable components.

---

## 🛠️ Tech Stack

* WebdriverIO
* TypeScript
* Node.js
* Chrome Browser
* Docker & Docker Compose

---

## 📁 Project Structure

```
.
├── test/
│   ├── specs/          # Test cases
│   ├── pageobjects/    # Page Object Model files
├── wdio.conf.ts        # WebdriverIO configuration
├── package.json
├── Dockerfile
├── docker-compose.yml
```

---

## ⚙️ Installation

Clone the repository and install dependencies:

```bash
npm install
```

---

## ▶️ Run Tests (Local)

```bash
npx wdio run wdio.conf.ts
```

---

## 🐳 Run Tests Using Docker

Make sure Docker is installed.

```bash
docker compose up --build
```

This will:

* Build the Docker image
* Install dependencies
* Run the automation test suite

---

## 🔄 Test Execution Flow

1. WebdriverIO configuration is loaded
2. Test specifications are identified
3. Browser session is initialized
4. Test cases are executed
5. Results are displayed in the console

---

## ✅ Features

* End-to-End Automation
* Page Object Model (POM)
* Reusable components
* Docker support for consistent execution
* Scalable and maintainable framework

---

## 📊 Output

* Passed and failed test cases
* Error logs (if any)
* Execution status in terminal

---

## 📌 Conclusion

This project successfully demonstrates a robust automation framework for the Appverse platform.
With Docker integration, it ensures portability, scalability, and consistent execution across environments.

---

## 🔗 Reference

Appverse Testing Documentation:
https://internaldocs.viewzenlabs.in/books/internship-projects-2026/chapter/appverse-testing
