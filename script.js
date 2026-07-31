const container = document.querySelector(".button-container");
const display = document.querySelector(".display");
const input = document.getElementById("input");

const symbols = ["x", "AC", "...", "/", 7, 8, 9, "*", 4, 5, 6, "-", 1, 2, 3, "+", "...", 0, ".", "="];

symbols.map((element) => {
    const newBtn = document.createElement("button");
    newBtn.textContent = element;

    newBtn.addEventListener("click" , function(){
        if (element === "AC") {
            display.textContent = "";
        }else if (element === "x"){
            const newString = display.textContent.slice(0,display.textContent.length -1);
            display.textContent = newString;
        }else if (element === "="){
            calculate();
        }else{
            display.textContent = display.textContent + element;
        }
    })
    container.appendChild(newBtn)
}); 

function calculate(){
    const values = display.textContent.match(/(\d+\.?\d*|[\+\-\*\/])/g);


let result = 0;
let i = 0

while ( i<values.length) {
    if (values[i] === "*"){
        result = values[i - 1] * values[i+1];
        values.splice(i - 1,3,result);
    }else if (values[i] === "/"){
        result = values[i - 1] / values[i + 1 ]
        values.splice(i - 1,3,result);
        i--;
    } else {
      i++;
    }

    
  }
  let total = Number(values[0]);
  for (let i = 0; i< values.length;i++) {
    if (values[i] === "+"){
      total += Number(values[i + 1]);
    }else if (values[i] === "-") {
  
  
    }
    console.log(total)
    display.textContent = total;
    }
}
