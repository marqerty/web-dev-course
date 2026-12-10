const savedEmail = localStorage.getItem("email");
const email = document.querySelector<HTMLInputElement>('[name="email"]');
const session = document.querySelector<HTMLInputElement>('[name="session"]');

if (savedEmail && email && session) {
    email.value = savedEmail;
    session.checked = true;
}