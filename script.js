function saibaMais() {
    document
    .getElementById("sobre")
    .scrollIntoView({
        behavior: "smooth"
    });
}

document.querySelector("form")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert(
        "Mensagem enviada com sucesso!"
    );

    this.reset();
});
