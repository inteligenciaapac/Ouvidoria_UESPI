document.addEventListener("DOMContentLoaded", function() {
    // Alternador de Modo Escuro
    const btnDark = document.getElementById("toggle-dark");
    if(btnDark) {
        btnDark.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
        });
    }

    // Alternador de Alto Contraste
    const btnContrast = document.getElementById("toggle-contrast");
    if(btnContrast) {
        btnContrast.addEventListener("click", () => {
            document.body.classList.toggle("high-contrast");
        });
    }

    // Controle de Anonimato no Formulário de Manifestações
    const checkAnonimo = document.getElementById("anonimo");
    const camposIdentificacao = document.getElementById("campos-identificacao");

    if(checkAnonimo && camposIdentificacao) {
        checkAnonimo.addEventListener("change", function() {
            if(this.checked) {
                camposIdentificacao.style.display = "none";
                document.querySelectorAll(".req-id").forEach(el => el.removeAttribute("required"));
            } else {
                camposIdentificacao.style.display = "block";
                document.querySelectorAll(".req-id").forEach(el => el.setAttribute("required", "required"));
            }
        });
    }
});

// Mock Chat Online simulado
function abrirChat() {
    alert("Iniciando atendimento via Chat Online UniOuv...\nConectando com o próximo atendente disponível.");
}
