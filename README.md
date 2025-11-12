# 🏦 Bank Statement Analyzer – Backend

## 📌 Overview
This backend is built using **Node.js, Express.js, and MongoDB**.  
It parses **bank statements (CSV or PDF)**, analyzes financial data, and exposes APIs for the frontend.

---

## ⚙️ Features
- Upload and parse **CSV/PDF** bank statements  
- Store transactions in **MongoDB**  
- Analyze monthly activity:
  - 💰 Total Income
  - 💸 Total Expenses
  - 💼 Net Savings (Income - Expenses)
- Detect **recurring transactions**
- Identify **Top 5 Expense Categories**
- Export reports as **JSON** or **HTML**
- OOP Design: `Transaction`, `Analyzer`
- CLI Support for quick testing

---

## 🧰 Tech Stack
| Component | Technology |
|------------|-------------|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB |
| Parser | csv-parse, Multer |
| Environment | dotenv |


