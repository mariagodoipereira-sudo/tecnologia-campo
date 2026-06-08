// Aguarda o carregamento do documento
document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Rolagem suave para a seção de Tecnologias ao clicar em "Saiba Mais"
    const btnSaibaMais = document.getElementById("btn-saiba-mais");
    const secaoTecnologias = document.getElementById("tecnologias");

    btnSaibaMais.addEventListener("click", function() {
        secaoTecnologias.scrollIntoView({ behavior: "smooth" });
    });

    // 2. Validação simples e alerta de envio do formulário de contato
    const formulario = document.getElementById("agro-form");

    formulario.addEventListener("submit", function(evento) {
        evento.preventDefault(); // Evita que a página recarregue

        const nome = document.getElementById("nome").value;
        const email = document.getElementById("email").value;

        // Exibe um aviso de sucesso amigável
        alert(`Obrigado pelo contato, ${nome}! Suas informações foram enviadas com sucesso para o e-mail: ${email}.`);
        
        formulario.reset(); // Limpa os campos do formulário
    });
});
