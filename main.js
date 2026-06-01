
const nameIpt = document.getElementById("nameIpt");
const emailIpt = document.getElementById("emailIpt");
const ageIpt = document.getElementById("ageIpt");
const formBtn = document.getElementById("formBtn");
const clearBtn = document.getElementById("clearBtn");
const greeting = document.getElementById("greeting");
const alertContainer = document.getElementById("alertContainer");


formBtn.addEventListener("click", (evento) => {
    evento.preventDefault(); 
    
  
    alertContainer.innerHTML = "";
    greeting.innerText = "";
    
   
    let errors = [];

    
    const nameValue = nameIpt.value.trim();
    const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{3,}$/;
    if (!nameRegex.test(nameValue)) {
        errors.push("El <b>Nombre</b> debe tener al menos 3 caracteres y contener únicamente letras.");
    }

    
    const emailValue = emailIpt.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
        errors.push("El formato del <b>Email</b> no es válido.");
    }

    const ageValue = ageIpt.value.trim();
    const ageNumber = Number(ageValue);
    if (ageValue === "" || isNaN(ageNumber) || ageNumber <= 0) {
        errors.push("La <b>Edad</b> debe ser un número válido y estrictamente positivo.");
    }

    if (errors.length > 0) {
    
        errors.forEach(errorMsg => {
            const alertDiv = document.createElement("div");
            alertDiv.className = "alert alert-danger alert-dismissible fade show";
            alertDiv.setAttribute("role", "alert");
            alertDiv.innerHTML = `
                ${errorMsg}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            `;
            alertContainer.appendChild(alertDiv);
        });
    } else {
     
        greeting.innerText = `¡Hola, ${nameValue}! Tus datos han sido validados con éxito.`;
    }
});

clearBtn.addEventListener("click", () => {

    nameIpt.value = "";
    emailIpt.value = "";
    ageIpt.value = "";
    

    alertContainer.innerHTML = "";
    
  
    greeting.innerText = "";
});