function checkForm(event) {
    const password = document.querySelector('[name="password"]').value;
    const message = document.querySelector('[name="password-error-message"]');
    const confirmPassword = document.querySelector('[name="confirm-password"]').value;
    const confirmMessage = document.querySelector('[name="password-confirm-error-message"]');
    
    message.textContent = "";
    confirmMessage.textContent = "";

    if (password.length < 8){
        event.preventDefault();
        message.textContent = "Пароль должен содержать минимум 8 символов";
        return;
    }
    if (password !== confirmPassword) {
        event.preventDefault();
        confirmMessage.textContent = "Пароли не совпадают";
        return;
    }

    const email = document.querySelector('[name="email"]').value;
    const remember = document.querySelector('[name="session"]').checked;

    if (remember) {
        localStorage.setItem("email", email);
    } else {
        localStorage.removeItem("email");
    }
}

function HSEClick() {
    alert("ура вы вошли с аккаунтом HSE!");
    console.log("HSE click");
}
function GoogleClick() {
    alert("ура вы вошли с аккаунтом Google!");
    console.log("google click");
}
