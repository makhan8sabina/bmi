function calculateBmi(w,h){
    return w/(h**2);
}
function getCategory(bmi){
    if (bmi<18.5) return{name: 'Underweight',
        cssClass: 'underweight'};
    if (bmi<25) return{name: 'Normal',
        cssClass: 'normal'};
    if (bmi<30) return {name: 'Overweight',
        cssClass: 'overweight'};
    return {name: 'obese', cssClass: 'obese'};
    }

module.exports={calculateBmi, getCategory};