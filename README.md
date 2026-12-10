# Assignment 1: BMI Calculator with Routing in Node.js
 
**Name:** Makhan Sabina
**Group:** SE-2509
 
## Objective
 
The goal of this assignment is to get familiar with server-side programming in Node.js: routing, handling HTTP requests, and processing form data. I built a simple web service with Express that calculates Body Mass Index (BMI) from the weight and height entered by the user and shows the result with a color-coded category.
 
## Project structure
 
```
bmi-calculator/
├── public/
│   └── style.css      # styles for the form and results
├── bmi.js             # BMI calculation and category logic
├── server.js          # Express server and routes
├── package.json
├── .gitignore
└── README.md
```
 
## How to run
 
```bash
npm install
node server.js
```
 
Then open http://localhost:3000 in the browser.
 
## Steps
 
### Step 1. Create the Node.js project and install Express
 
I checked that Node.js is installed, created a project folder, initialized it with `npm init -y` and installed Express with `npm install express`.
 
### Step 2. Project structure
 
I split the code into several files: `server.js` for the server and routes, `bmi.js` for the calculation logic, and `public/style.css` for the styles.
 
![Step 2: project structure](image-1.png)
 
### Step 3. Express server on port 3000 and middleware
 
I created the Express app and made it listen on port 3000. I enabled `express.urlencoded({ extended: true })` so that data from POST forms is available in `req.body`, and `express.static` to serve the CSS file from the `public` folder.
 
![Step 3: server running in the terminal](image.png)
 
### Step 4. GET / route: the HTML form
 
The `GET /` route returns an HTML page with a form where the user enters weight (kg) and height (m). The form is sent to `/calculate-bmi` using the POST method.
 
![Step 4: the form](image-2.png)
 
### Step 5. POST /calculate-bmi route and server-side validation
 
The route reads `weight` and `height` from `req.body`, converts them to numbers and checks that both values are present, finite and strictly greater than 0. If the input is invalid, the server responds with status 400 and an error message on the page.
 
![Step 5: validation error]!(image-3.png)
 
### Step 6. BMI calculation and categories
 
The BMI is calculated with the formula `BMI = weight (kg) / height² (m)`. The category is chosen by the value:
 
| BMI | Category |
|---|---|
| < 18.5 | Underweight |
| 18.5 to < 25 | Normal weight |
| 25 to < 30 | Overweight |
| >= 30 | Obese |
 
I used strict `<` comparisons so that there are no gaps between ranges (for example, a BMI of 24.95).
 
![Step 6: normal weight result](image-5.png)
 
### Step 7. User interface and color-coded results
 
I added CSS for a clean, responsive layout, styled inputs and a button. The result block changes color depending on the category: blue for underweight, green for normal, yellow for overweight and red for obese.
 
![Step 7: overweight result](image-6.png)
![Step 7: obese result](image-7.png)
![Step 7: underweight result](image-4.png)
 
### Step 8. GitHub
 
I uploaded the project to a public GitHub repository and made a separate commit for each part of the work.
 
![Step 8: commit history](image-8.png)
 In this assignment I built a BMI calculator web service with Node.js and Express. The server has two routes: `GET /` returns an HTML form, and `POST /calculate-bmi` reads the weight and height from `req.body`, validates them on the server (both values must be finite numbers greater than 0), calculates the BMI and shows the result with its category on the page. The calculation logic is placed in a separate module (`bmi.js`), and the result block is color-coded with CSS depending on the category.

During the work I ran into several problems. PowerShell blocked `npm` because of the script execution policy, and `npm init` failed because my folder name was written in Cyrillic, so I created a separate project folder with a Latin name. Later the calculator always showed an error because I read `req.body.w` instead of `req.body.weight`: I learned that the keys in `req.body` come from the `name` attributes of the form fields. I also fixed a layout bug caused by `margin-top: 100%` on the heading.

Through this assignment I learned how Express handles routing, the difference between GET and POST, why server-side validation is necessary, and how to publish a project to GitHub with separate commits.
 