// PASSO 1 - SELEÇÃO DOS ELEMENTOS
const widgetChat = document.getElementById("chatbot-widget");
const botaoAbrir = document.getElementById("chatbot-toggle");
const botaoFechar = document.getElementById("chatbot-close");
const formularioChat = document.getElementById("chatbot-form");
const campoEntrada = document.getElementById("chatbot-input");
const areaMensagens = document.getElementById("chatbot-messages");

// PASSO 2 - CONTROLE DE ABRIR E FECHAR
botaoAbrir.addEventListener("click", () => {
    widgetChat.classList.add("aberto");
});

botaoFechar.addEventListener("click", () => {
    widgetChat.classList.remove("aberto");
});

// PASSO 3 - FUNÇÃO PARA ADICIONAR MENSAGEM
function adicionarMensagem(texto, tipo) {
    const elementoMensagem = document.createElement("div");
    elementoMensagem.classList.add("chatbot-message", `chatbot-message-${tipo}`);
    elementoMensagem.textContent = texto;
    areaMensagens.appendChild(elementoMensagem);
    areaMensagens.scrollTop = areaMensagens.scrollHeight;
}

// PASSO 4 - ENVIO DE MENSAGEM
formularioChat.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const mensagemUsuario = campoEntrada.value.trim();

    if (!mensagemUsuario) return;

    adicionarMensagem(mensagemUsuario, "user");
    campoEntrada.value = "";
    adicionarMensagem("Digitando...", "system");

    try {
        const respostaServidor = await fetch("https://traditional-morbifically-louanne.ngrok-free.dev/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                mensagem: mensagemUsuario
            })
        });

        if (!respostaServidor.ok) {
            throw new Error(`Erro HTTP: ${respostaServidor.status}`);
        }

        const dados = await respostaServidor.json();
        areaMensagens.lastChild.remove();
        
        if (dados.resposta) {
            adicionarMensagem(dados.resposta, "bot");
        } else {
            adicionarMensagem("Desculpe, não entendi. Pode reformular?", "bot");
        }

    } catch (erro) {
        console.error("Erro:", erro);
        if (areaMensagens.lastChild) {
            areaMensagens.lastChild.remove();
        }
        adicionarMensagem("Erro ao conectar com o servidor. Tente novamente.", "system");
    }
});

// Mensagem de boas-vindas quando o chat abrir
botaoAbrir.addEventListener("click", function() {
    if (areaMensagens.children.length === 0) {
        setTimeout(() => {
            adicionarMensagem("Olá! Como posso ajudar você com seu pet hoje?", "bot");
        }, 500);
    }
});