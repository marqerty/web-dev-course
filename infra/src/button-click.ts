type Formochka = {
  email: string;
  password: string;
  session: boolean;
};

function checkForm(event: Event) {
  const email = document.querySelector<HTMLInputElement>("[name='email']");
  const password =
    document.querySelector<HTMLInputElement>("[name='password']");
  const session = document.querySelector<HTMLInputElement>("[name='session']");
  const message = document.querySelector("[name='password-error-message']");

  if (!email || !password || !session || !message) {
    event.preventDefault();
    return;
  }

  const form: Formochka = {
    email: email.value,
    password: password.value,
    session: session.checked,
  };

  message.textContent = "";

  if (form.password.length < 8) {
    event.preventDefault();
    message.textContent = "Пароль должен содержать минимум 8 символов";
    return;
  }

  if (form.email !== "ivan@example.lala" || form.password !== "12345ivan") {
    event.preventDefault();
    message.textContent = "Неверный email или пароль";
    return;
  }

  if (form.session) {
    localStorage.setItem("email", form.email);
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

document.querySelector("form")?.addEventListener("submit", checkForm);
document.querySelector("#hse-sign-in")?.addEventListener("click", HSEClick);
document
  .querySelector("#google-sign-in")
  ?.addEventListener("click", GoogleClick);
