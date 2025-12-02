const form = document.querySelector("form");

form.addEventListener("submit", function(e){
    e.preventDefault()

    const height = parseInt(document.querySelector("#height").value);
    const weight = parseInt(document.querySelector("#weight").value);
    const result = document.querySelector("#results");

    if(height === "" || height < 0 || isNaN(height)){
        const errorMessage = document.createTextNode("Please Enter a valid Height");
        result.appendChild(errorMessage);
    } else if(weight === "" || weight < 0 || isNaN(weight)){
        const errorMessage = document.createTextNode("Please Enter a valid Weight");
        result.appendChild(errorMessage);
    }else{

     const bmi = (weight / ((height*height)/10000)).toFixed(2);

     result.innerHTML = `<span>${bmi}<span>`

     const guidingMessage = document.createElement("p");
     
     if(bmi < 18.6){
         guidingMessage.appendChild(document.createTextNode("You are under weight"))
         result.appendChild(guidingMessage);
     }
     else if(bmi >= 18.6 && bmi <= 24.9 ){
        guidingMessage.appendChild(document.createTextNode("You are in Normal weight"))
        result.appendChild(guidingMessage);
     }
     else if(bmi > 24.9){
        guidingMessage.appendChild(document.createTextNode("You are over weight"))
        result.appendChild(guidingMessage);
     }
    }
})