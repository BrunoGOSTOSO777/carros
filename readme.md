# Garagem Inteligente Unificada

Um sistema web completo para gerenciar e interagir com uma frota de veículos, incluindo controle de manutenção, agendamentos e persistência de dados no navegador, agora com uma estrutura de código modular.

![Screenshot da Garagem Inteligente](images/screenshot.png)
*(Sugestão: Tire um print da sua aplicação funcionando e adicione na pasta `images`)*

---

## ✨ Funcionalidades Principais

*   **Adição e Remoção de Veículos:** Permite adicionar e remover diferentes tipos de veículos da garagem.
*   **Persistência de Dados:** Todos os veículos e seus históricos são salvos no `LocalStorage`.
*   **Interação em Tempo Real:** Ligar, desligar, acelerar, frear, e usar funções especiais (Turbo, Carga).
*   **Gerenciamento de Manutenção:** Um modal dedicado para visualizar o histórico e registrar/agendar novos serviços.
*   **Lembretes de Agendamentos:** Um painel que exibe automaticamente todos os serviços agendados para o futuro.

---

## 🛠️ Tecnologias Utilizadas

*   **HTML5**
*   **CSS3 (Flexbox)**
*   **JavaScript (ES6+)**
    *   **Módulos (Import/Export):** Código organizado com cada classe em seu próprio arquivo.
    *   **Programação Orientada a Objetos (POO)**
    *   **LocalStorage API**

---

## 🚀 Como Executar o Projeto

Este projeto é uma aplicação web estática.

1.  **Clone o repositório:**
    ```bash
    git clone https://seu-repositorio-aqui.git
    ```
2.  **Abra o arquivo `index.html`:**
    *   Navegue até a pasta do projeto e dê um duplo clique no arquivo `index.html`.
    *   **Importante:** Devido ao uso de Módulos JavaScript (`import/export`), alguns navegadores podem bloquear a execução por segurança (CORS policy) se você abrir o arquivo diretamente do sistema. A maneira correta de testar é usando um servidor local.

**A forma mais fácil de rodar é com a extensão "Live Server" no Visual Studio Code.**
1. Instale a extensão "Live Server".
2. Clique com o botão direito no arquivo `index.html` e selecione "Open with Live Server".

---

## 📂 Estrutura do Projeto

A estrutura foi refatorada para usar módulos, promovendo melhor organização e manutenibilidade.

/projeto-garagem-final
├── 📂 images/
├── 📂 js/
│ ├── 📂 classes/
│ │ ├── Manutencao.js
│ │ ├── Veiculo.js
│ │ ├── Carro.js
│ │ ├── CarroEsportivo.js
│ │ ├── Caminhao.js
│ │ └── GaragemApp.js
│ └── main.js
├── 📄 index.html
├── 📄 style.css
└── 📄 README.md