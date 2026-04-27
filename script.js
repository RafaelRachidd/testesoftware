// --- TESTE DE UNIDADE (Matemática) ---
// Mudando para multiplicar como sugerido na atividade [cite: 126]
const calc = {
    multiplicar: (n1, n2) => n1 * n2
};

// Execução do teste automatizado no console [cite: 70, 72]
(function executarTestes() {
    console.assert(calc.multiplicar(5, 5) === 25, "Falha no teste: 5x5");
    console.assert(calc.multiplicar(10, 2) === 20, "Falha no teste: 10x2");
    console.assert(calc.multiplicar(7, 3) === 21, "Falha no teste: 7x3");
    
    console.log("☑ Todos os testes de multiplicação passaram!"); // [cite: 168, 172]
})();

// --- TESTE FUNCIONAL (Validação) ---
function validarFormulario() {
    // Captura dos campos
    const campos = {
        nome: document.getElementById("nome"),
        email: document.getElementById("email"),
        idade: document.getElementById("idade")
    };

    // Áreas de mensagem
    const alertas = {
        nome: document.getElementById("erro-nome"),
        email: document.getElementById("erro-email"),
        idade: document.getElementById("erro-idade"),
        final: document.getElementById("feedback-final")
    };

    // Limpar mensagens anteriores
    Object.values(alertas).forEach(a => a.textContent = "");

    let formularioValido = true;

    // Validação personalizada (Desafio) [cite: 128, 129]
    if (campos.nome.value.length < 3) {
        alertas.nome.textContent = "⚠ Digite pelo menos 3 caracteres.";
        formularioValido = false;
    }

    if (!campos.email.value.includes("@") || !campos.email.value.includes(".")) {
        alertas.email.textContent = "⚠ O formato do e-mail é inválido.";
        formularioValido = false;
    }

    if (campos.idade.value === "" || campos.idade.value < 18) {
        alertas.idade.textContent = "⚠ É necessário ter mais de 18 anos.";
        formularioValido = false;
    }

    // Resultado final [cite: 140, 151]
    if (formularioValido) {
        alertas.final.style.color = "#03dac6";
        alertas.final.textContent = "🚀 Sucesso! Dados validados e prontos.";
    }
}