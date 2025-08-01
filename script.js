/* ==================================================================
   PARTE 1: DEFINIÇÃO DAS CLASSES
================================================================== */

/**
 * Representa um registro de manutenção de um veículo.
 */
class Manutencao {
    constructor(data, tipo, custo, descricao = '') {
        this.data = data; // Formato YYYY-MM-DD
        this.tipo = tipo;
        this.custo = parseFloat(custo) || 0;
        this.descricao = descricao;
    }

    /**
     * Formata os dados da manutenção para exibição amigável.
     * @returns {string} Texto formatado.
     */
    formatarParaExibicao() {
        const dataObj = new Date(this.data + 'T00:00:00'); // Garante fuso horário local
        const dataFormatada = dataObj.toLocaleDateString('pt-BR');
        return `${this.tipo} em ${dataFormatada} - R$ ${this.custo.toFixed(2)}`;
    }
}

/**
 * Classe base para todos os veículos do sistema.
 */
class Veiculo {
    constructor(modelo, cor, imagem, velocidadeMaxima) {
        this.id = `veiculo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        this.modelo = modelo;
        this.cor = cor;
        this.imagem = imagem; // Caminho local para a imagem
        this.velocidadeMaxima = velocidadeMaxima;
        this.ligado = false;
        this.velocidade = 0;
        this.historicoManutencao = [];
    }

    ligar() { /* ... implementação existente ... */ }
    desligar() { /* ... implementação existente ... */ }
    acelerar() { /* ... implementação existente ... */ }
    frear() { /* ... implementação existente ... */ }

    buzinar() {
        tocarSom('audioBuzina');
    }

    exibirInformacoes() {
        const statusTexto = this.ligado ? 'Ligado' : 'Desligado';
        return `Modelo: ${this.modelo}\nCor: ${this.cor}\nStatus: ${statusTexto}\nVelocidade: ${this.velocidade} km/h`;
    }

    adicionarManutencao(manutencao) {
        if (!(manutencao instanceof Manutencao)) {
            console.error("Tentativa de adicionar um objeto que não é Manutencao.");
            return false;
        }
        this.historicoManutencao.push(manutencao);
        this.historicoManutencao.sort((a, b) => new Date(b.data) - new Date(a.data));
        return true;
    }
}

class Carro extends Veiculo {
    constructor(modelo, cor) {
        // ATENÇÃO: Usando caminho de imagem local
        super(modelo, cor, 'images/carro_comum.png', 120);
        this.tipoVeiculo = 'Carro';
    }
}

class CarroEsportivo extends Veiculo {
    constructor(modelo, cor) {
        // ATENÇÃO: Usando caminho de imagem local
        super(modelo, cor, 'images/carro_esportivo.png', 250);
        this.tipoVeiculo = 'CarroEsportivo';
        this.turboAtivado = false;
    }
    // ... métodos específicos ...
}

class Caminhao extends Veiculo {
    constructor(modelo, cor, capacidadeCarga) {
        // ATENÇÃO: Usando caminho de imagem local
        super(modelo, cor, 'images/caminhao.png', 90);
        this.tipoVeiculo = 'Caminhao';
        this.capacidadeCarga = capacidadeCarga;
        this.cargaAtual = 0;
    }
    // ... métodos específicos ...
}

/* ==================================================================
   PARTE 2: GERENCIAMENTO DE DADOS (LocalStorage)
================================================================== */

/**
 * Recria as instâncias das classes a partir dos dados JSON do LocalStorage.
 * Isso é crucial para que os métodos das classes (ex: formatarParaExibicao) funcionem.
 */
function reviverClasses(key, value) {
    if (typeof value === 'object' && value !== null) {
        if (value.hasOwnProperty('custo') && value.hasOwnProperty('tipo')) {
            return new Manutencao(value.data, value.tipo, value.custo, value.descricao);
        }
        if (value.hasOwnProperty('tipoVeiculo')) {
            let veiculo;
            switch (value.tipoVeiculo) {
                case 'Carro': veiculo = new Carro(value.modelo, value.cor); break;
                case 'CarroEsportivo': veiculo = new CarroEsportivo(value.modelo, value.cor); break;
                case 'Caminhao': veiculo = new Caminhao(value.modelo, value.cor, value.capacidadeCarga); break;
                default: return value;
            }
            Object.assign(veiculo, value); // Restaura todas as propriedades salvas
            return veiculo;
        }
    }
    return value;
}

function salvarGaragem(veiculos) {
    try {
        localStorage.setItem('garagemInteligente', JSON.stringify(veiculos));
    } catch (e) {
        console.error("Erro ao salvar dados no LocalStorage:", e);
        alert("Não foi possível salvar os dados. O armazenamento pode estar cheio.");
    }
}

function carregarGaragem() {
    const garagemSalva = localStorage.getItem('garagemInteligente');
    if (garagemSalva) {
        try {
            return JSON.parse(garagemSalva, reviverClasses);
        } catch (e) {
            console.error("Erro ao carregar dados do LocalStorage:", e);
            alert("Não foi possível carregar os dados salvos. Começando com uma garagem vazia.");
            return [];
        }
    }
    return [];
}


/* ==================================================================
   PARTE 3: LÓGICA DA APLICAÇÃO E UI
================================================================== */
class GaragemApp {
    constructor() {
        this.veiculos = carregarGaragem();
        this.veiculoSelecionado = null;
        this.inicializarDOM();
        this.adicionarEventListeners();
        this.renderizarTudo();
    }

    inicializarDOM() {
        // Seleciona todos os elementos do DOM uma única vez
        this.painelSelecao = document.getElementById('painel-selecao');
        this.listaVeiculosEl = document.getElementById('lista-veiculos');
        this.listaAgendamentosEl = document.getElementById('lista-agendamentos');
        this.painelInteracao = document.getElementById('painel-interacao');
        this.painelPlaceholder = document.getElementById('painel-placeholder');
        this.veiculoSelecionadoTitulo = document.getElementById('veiculoSelecionado');
        this.imagemVeiculoEl = document.getElementById('imagemVeiculo');
        this.velocimetroBarraEl = document.getElementById('velocimetro-barra');
        this.informacoesVeiculoEl = document.getElementById('informacoesVeiculo');
        this.controlesAcoes = document.getElementById('controles-acoes');
        
        // Modal
        this.modalManutencao = document.getElementById('modal-manutencao');
        this.closeModalButton = document.querySelector('.close-button');
        this.formManutencao = document.getElementById('form-manutencao');
        this.historicoListaEl = document.getElementById('historico-lista');
    }

    adicionarEventListeners() {
        this.painelSelecao.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') {
                this.adicionarVeiculo(e.target.dataset.tipo);
            }
        });

        this.controlesAcoes.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') {
                this.interagir(e.target.dataset.acao);
            }
        });

        this.closeModalButton.addEventListener('click', () => this.fecharModalManutencao());
        window.addEventListener('click', (e) => {
            if (e.target == this.modalManutencao) this.fecharModalManutencao();
        });

        this.formManutencao.addEventListener('submit', (e) => this.registrarManutencao(e));
    }
    
    // --- LÓGICA PRINCIPAL ---
    
    adicionarVeiculo(tipo) {
        let veiculo;
        switch (tipo) {
            case 'carro': veiculo = new Carro("Fusca", "Azul"); break;
            case 'esportivo': veiculo = new CarroEsportivo("Ferrari", "Vermelho"); break;
            case 'caminhao': veiculo = new Caminhao("Scania", "Branco", 5000); break;
            default: return;
        }
        this.veiculos.push(veiculo);
        salvarGaragem(this.veiculos);
        this.selecionarVeiculo(veiculo.id); // Seleciona o veículo recém-criado
        this.renderizarTudo();
        alert(`${veiculo.modelo} foi adicionado à garagem!`);
    }

    selecionarVeiculo(id) {
        this.veiculoSelecionado = this.veiculos.find(v => v.id === id) || null;
        this.renderizarTudo();
    }
    
    interagir(acao) {
        if (!this.veiculoSelecionado) return;
        if (acao === 'manutencao') {
            this.abrirModalManutencao();
            return;
        }
        // ... outras interações ...
        salvarGaragem(this.veiculos);
        this.renderizarPainelInteracao();
    }

    registrarManutencao(event) {
        event.preventDefault();
        if (!this.veiculoSelecionado) return;

        const data = document.getElementById('manutencao-data').value;
        const tipo = document.getElementById('manutencao-tipo').value;
        const custo = document.getElementById('manutencao-custo').value;
        const descricao = document.getElementById('manutencao-descricao').value;

        if (!data || !tipo || custo === '') {
            alert("Por favor, preencha Data, Tipo e Custo.");
            return;
        }
        
        const novaManutencao = new Manutencao(data, tipo, custo, descricao);
        if (this.veiculoSelecionado.adicionarManutencao(novaManutencao)) {
            salvarGaragem(this.veiculos);
            alert('Manutenção registrada com sucesso!');
            this.formManutencao.reset();
            this.fecharModalManutencao();
            this.renderizarTudo();
        }
    }

    // --- FUNÇÕES DE RENDERIZAÇÃO ---

    renderizarTudo() {
        this.renderizarListaVeiculos();
        this.renderizarPainelPrincipal();
        this.renderizarAgendamentos();
    }

    renderizarListaVeiculos() {
        this.listaVeiculosEl.innerHTML = '';
        if (this.veiculos.length === 0) {
            this.listaVeiculosEl.innerHTML = '<p>Sua garagem está vazia.</p>';
            return;
        }
        this.veiculos.forEach(veiculo => {
            const card = document.createElement('div');
            card.className = 'veiculo-card';
            if (this.veiculoSelecionado && this.veiculoSelecionado.id === veiculo.id) {
                card.classList.add('selecionado');
            }
            card.dataset.id = veiculo.id;
            card.innerHTML = `<img src="${veiculo.imagem}" alt="${veiculo.modelo}"><p>${veiculo.modelo}</p>`;
            card.addEventListener('click', () => this.selecionarVeiculo(veiculo.id));
            this.listaVeiculosEl.appendChild(card);
        });
    }

    renderizarPainelPrincipal() {
        if (this.veiculoSelecionado) {
            this.painelInteracao.classList.remove('hidden');
            this.painelPlaceholder.classList.add('hidden');
            this.renderizarPainelInteracao();
        } else {
            this.painelInteracao.classList.add('hidden');
            this.painelPlaceholder.classList.remove('hidden');
        }
    }

    renderizarPainelInteracao() {
        const veiculo = this.veiculoSelecionado;
        if (!veiculo) return;

        this.veiculoSelecionadoTitulo.textContent = `Controlando: ${veiculo.modelo}`;
        this.imagemVeiculoEl.src = veiculo.imagem;
        this.informacoesVeiculoEl.innerHTML = veiculo.exibirInformacoes();
        const percentualVelocidade = (veiculo.velocidade / veiculo.velocidadeMaxima) * 100;
        this.velocimetroBarraEl.style.width = `${percentualVelocidade}%`;
    }
    
    renderizarAgendamentos() {
        this.listaAgendamentosEl.innerHTML = '';
        const hoje = new Date();
        hoje.setHours(0, 0, 0, 0);
        let encontrou = false;
        
        this.veiculos.forEach(v => {
            v.historicoManutencao.forEach(m => {
                const dataM = new Date(m.data + 'T00:00:00');
                if (dataM >= hoje) {
                    encontrou = true;
                    const item = document.createElement('div');
                    item.className = 'agendamento-item';
                    item.innerHTML = `<strong>${v.modelo}:</strong> ${m.tipo} em ${dataM.toLocaleDateString('pt-BR')}`;
                    this.listaAgendamentosEl.appendChild(item);
                }
            });
        });
        
        if (!encontrou) {
            this.listaAgendamentosEl.innerHTML = '<p>Nenhum agendamento futuro.</p>';
        }
    }
    
    // --- CONTROLE DO MODAL ---
    
    abrirModalManutencao() {
        const veiculo = this.veiculoSelecionado;
        if (!veiculo) return;
        
        document.getElementById('modal-titulo').textContent = `Manutenção do ${veiculo.modelo}`;
        this.historicoListaEl.innerHTML = '';
        if (veiculo.historicoManutencao.length > 0) {
            veiculo.historicoManutencao.forEach(m => {
                const item = document.createElement('li');
                item.textContent = m.formatarParaExibicao();
                this.historicoListaEl.appendChild(item);
            });
        } else {
            this.historicoListaEl.innerHTML = '<li>Nenhum registro encontrado.</li>';
        }
        this.modalManutencao.classList.remove('hidden');
    }

    fecharModalManutencao() {
        this.modalManutencao.classList.add('hidden');
    }
}

// Inicializa a aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    new GaragemApp();
});

// Função auxiliar para tocar sons
function tocarSom(id) {
    const audio = document.getElementById(id);
    if (audio) {
        audio.currentTime = 0;
        audio.play().catch(e => console.error("Erro ao tocar áudio:", e));
    }
}