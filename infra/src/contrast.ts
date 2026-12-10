const checkbox = document.querySelector<HTMLInputElement>("#contrast-toggle");

if (checkbox) {
    checkbox.onchange = () => {
        document.body.classList.toggle("contrast", checkbox.checked);
    };
}