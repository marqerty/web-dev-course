const savedEmail = localStorage.getItem("email");
if (savedEmail) {
    document.querySelector('[name="email"]').value = savedEmail;
    document.querySelector('[name="session"]').checked = true;
}