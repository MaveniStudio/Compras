const form = document.querySelector("form");
const input = document.getElementById("compras");
const lista = document.querySelector("ul");

form.onsubmit = ( (event) => {
    event.preventDefault(); 
    addItem();
});


document.querySelectorAll(".delete").forEach(button => {
    button.addEventListener("click", function () {
        button.parentElement.remove();
        mostrarAlerta();
    });
});


function mostrarAlerta() {
    const alerta = document.getElementById("alerta");
    alerta.textContent = "⚠️ O item foi removido da lista.";

    alerta.classList.add("show");

    setTimeout(() => {
        alerta.classList.remove("show");
    }, 2500); // desaparece em 2.5s
}

function addItem() {
    const texto = input.value.trim();
    if (texto === "") return;

    const li = document.createElement("li");

    const label = document.createElement("label");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.classList.add("Checkbox");

    const span = document.createElement("span");
    span.textContent = texto;

    label.appendChild(checkbox);
    label.appendChild(span);

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete");
    deleteBtn.textContent = "🗑️";

    deleteBtn.addEventListener("click", function () {
    li.remove();
    mostrarAlerta();
  });


    li.appendChild(label);
    li.appendChild(deleteBtn);

    lista.appendChild(li);
    input.value = "";
}
