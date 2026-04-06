let form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let boy = document.querySelector("#boy");
    let girl = document.querySelector("#girl");

    const p1 = boy.value.length;
    const p2 = girl.value.length;

    const result = Math.pow(p1 + p2, 3) % 101;

    const h2 = document.querySelector("h3");
    h2.textContent = `Result: ${result}%`;
    form.rest();
});