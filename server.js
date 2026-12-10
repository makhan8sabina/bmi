const express=require('express');
const path=require('path');
const {calculateBmi, getCategory}=require('./bmi');

const app=express();
const PORT=3000;

app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, 'public')));

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function renderPage(content='', values={}){
    const { weight = '', height = '' } = values;
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>BMI Calculator</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <main class="card">
    <p class="tagline">Health check</p>
    <h1>BMI Calculator</h1>
    <form action="/calculate-bmi" method="POST">
      <label for="weight">Weight (kg)</label>
      <input type="number" id="weight" name="weight" step="any" placeholder="e.g. 65" value="${escapeHtml(weight)}">

     <label for="height">Height (cm)</label>
     <input type="number" id="height" name="height" step="any" placeholder="e.g. 170" value="${escapeHtml(height)}">

      <button type="submit">Calculate</button>
    </form>
    ${content}
  </main>
</body>
</html>`;
}

app.get('/', (req, res)=>{
    res.send(renderPage());
});

app.post('/calculate-bmi', (req, res)=>{
    const w=Number(req.body.weight);
    const h=Number(req.body.height);
    const values={ weight: req.body.weight, height: req.body.height };

    const isValid=Number.isFinite(w) && Number.isFinite(h) && w>0 && h>0;
    if (!isValid){
        return res.status(400).send(
            renderPage(`<div class="result error">
        Please enter valid positive numbers for weight and height.
      </div>`, values)
        );
    }

    const bmi=calculateBmi(w,h/100);
    const {name, cssClass}=getCategory(bmi);

    res.send(
        renderPage(`<div class="result ${cssClass}">
      <p class="value">Your BMI: ${bmi.toFixed(1)}</p>
      <p>Category: ${name}</p>
    </div>`, values)
    );
});

app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});