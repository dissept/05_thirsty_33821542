# The Thirsty Student Shop

A Node.js web application built using Express.js and EJS. The application displays drink categories, allows users to register, search for drinks, view shop locations, and complete a customer survey.

---

## Technologies Used

- **Node.js** – runs the server environment  
- **Express.js** – handles routing and HTTP requests  
- **EJS** – renders dynamic HTML pages  
- **CSS** – provides styling (purple theme)

---

## Main Routes

| Route               | Purpose |
|--------------------|---------|
| `/`                 | Home page showing shop name and drink categories |
| `/about`            | Displays shop locations, managers, and addresses |
| `/search`           | Search form for drink categories (GET form) |
| `/search_result`    | Shows search results |
| `/register`         | Registration form (POST form) |
| `/registered`       | Displays confirmation after registration |
| `/survey`           | Customer survey form |
| `/survey_submitted` | Shows submitted survey responses |

---

## How to Install and Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/dissept/05_thirsty_33821542.git
cd 05_thirsty_33821542

---
### 2. Install dependencies

npm install

---
### 3. Start the application
node index.js

---
###4. Open in your browser

http://localhost:8000

---
How to Run on the University Server
ssh aberj003@doc.gold.ac.uk
cd ~/public_html/05_thirsty_33821542
forever start index.js
To view running apps:
forever list
To stop the app:
forever stop <id>
Live Application URL
http://www.doc.gold.ac.uk/usr/232/
Author
Student ID: 33821542
Dynamic Web Applications – Goldsmiths, University of London