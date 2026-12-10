const express=require('express');
const path=require('path');
const {calculateBmi, getCategory}=require('./bmi');

const app=express();
const PORT=3000;

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, 'public')));

function renderPage(content=''){
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap" rel="stylesheet">
  git<link rel="stylesheet" href="/style.css">
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="card">
  <p class="tagline">Health check</p>
  <h1>BMI Calculator</h1>
  <form action="/calculate-bmi" method="POST">
      <label for="weight">Weight (kg)</label>
      <input type="number" id="weight" name="weight" step="any" placeholder="e.g. 65">

      <label for="height">Height (m)</label>
      <input type="number" id="height" name="height" step="any" placeholder="e.g. 1.70">

      <button type="submit">Calculate</button>
    </form>
    ${content}
  </main>
</body>
</html>`;
}

app.get('/', (req, res)=>{
    res.send(renderPage())
});

app.post('/calculate-bmi', (req, res)=>{
    const w=Number(req.body.weight);
    const h=Number(req.body.height);

    const isValid=Number.isFinite(w) && Number.isFinite(h) && w>0 && h>0;
    if (!isValid){
        return res.status(400).send(
            renderPage(`<div class="result error">
        Please enter valid positive numbers for weight and height.
      </div>`)
        );}

    const bmi=calculateBmi(w,h);
    const{name, cssClass}=getCategory(bmi);

    res.send(
        renderPage(`<div class="result ${cssClass}">
      <p class="value">Your BMI: ${bmi.toFixed(1)}</p>
      <p>Category: ${name}</p>
    </div>`)
    );
});

app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});

