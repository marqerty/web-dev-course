function checkForm(event) {
    const email = document.querySelector('[name="email"]').value;
    const password = document.querySelector('[name="password"]').value;
    const message = document.querySelector('[name="password-error-message"]');
    // const confirmPassword = document.querySelector('[name="confirm-password"]').value;
    // const confirmMessage = document.querySelector('[name="password-confirm-error-message"]');
    
    const testEmail = "ivan@example.lala";
    const testPassword = "12345ivan";
    message.textContent = "";
    // confirmMessage.textContent = "";

    if (password.length < 8){
        event.preventDefault();
        message.textContent = "Пароль должен содержать минимум 8 символов";
        return;
    }
    // if (password !== confirmPassword) {
    //     event.preventDefault();
    //     confirmMessage.textContent = "Пароли не совпадают";
    //     return;
    // }
    if (email !== testEmail || password !== testPassword) {
        event.preventDefault();
        message.textContent = "Неверный email или пароль";
        return;
    }
    
    const remember = document.querySelector('[name="session"]').checked;

    if (remember) {
        localStorage.setItem("email", email);
    } else {
        localStorage.removeItem("email");
    }

    alert("Поздравляю, вы вошли в аккаунт!");
}

function HSEClick() {
    alert("ура вы вошли с аккаунтом HSE!");
    console.log("HSE click");
}
function GoogleClick() {
    alert("ура вы вошли с аккаунтом Google!");
    console.log("google click");
}
