let imc = 0
function validarFormularioImc(){
    let error = false;
    let inputPeso = document.getElementById("txtPeso");
    let inputEstatura = document.getElementById("txtEstatura");

    if(inputPeso.value == "") {
        error = true
        inputPeso.classList.add("input-error");
    } else {
        inputPeso.classList.remove("input-error");
    }

    if(inputEstatura.value == "") {
        error = true
        inputEstatura.classList.add("input-error");
    } else {
        inputEstatura.classList.remove("input-error");
    }

    if(error == true){
        Swal.fire({ 
            "title":"No se puede realizar el cálculo",
            "text" : "Por favor revise los campos resaltados",
            "icon" : "warning"
        });
    } else {
        calcularImc();
    }
}

function calcularImc(){
    let = peso = document.getElementById("txtPeso").value;
    let = estatura = document.getElementById("txtEstatura").value;

    imc = peso / Math.pow(estatura,2);

    document.getElementById("txtIMC").value = imc.toFixed(2);


    let clasificacionIMC = clasificarImc();

    document.getElementById("txtClasificacion").value = clasificacionIMC;
}

document.getElementById("btnCalcularImc").addEventListener("click", validarFormularioImc);


function clasificarImc(){
let clasificacionIMC;
if (imc<18.5) {
    clasificacionIMC = "Bajo de peso"
} else if (imc>= 18.5 && imc<24.9) {
    clasificacionIMC = "Normal"; 
} else if (imc >= 24.9 && imc<29.9) {
    clasificacionIMC = "Sobrepeso";
    } else {
        clasificacionIMC = "Obesidad";
    }

return clasificacionIMC;
}


function calcularArea(){
    let opcion = document.getElementById("sltFigura").value;
    let area = 0;

    let lado = document.getElementById("txtLado").value;
    let base = document.getElementById("txtBase").value;
    let altura = document.getElementById("txtAltura").value;
    let radio = document.getElementById("txtRadio").value;

    switch(opcion){
        case "1":
            //cuadrado
            area = lado * lado
        break;
    
        case "2":
            //rectángulo
            area = base * altura
        break;

        case "3":
            //círculo
            area = Math.PI * Math.pow(radio,2)
        break;
 
    }
    document.getElementById("txtArea").value = area;
}



document.getElementById("btnCalcularArea").addEventListener("click", calcularArea);