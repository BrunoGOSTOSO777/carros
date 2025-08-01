import { Carro } from './Carro.js';
import { CarroEsportivo } from './CarroEsportivo.js';
import { Caminhao } from './Caminhao.js';
import { Manutencao } from './Manutencao.js';
import { Veiculo } from './Veiculo.js';
/**
 * @class GaragemApp
 * @classdesc Orquestra toda a aplicação, gerenciando o estado, a UI e os eventos.
 */
export class GaragemApp {
    constructor() {
        this.veiculos = this.carregarGaragem();
        this.veiculoSelecionado = null;
        this.inicializarDOM();
        this.adicionarEventListeners();
        this.renderizarTudo();
    }

    /**
     * Mapeia os elementos HTML para propriedades da classe.
     * @private
     */
    inicializarDOM() {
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
        this.btnTurbo = document.getElementById('btnTurbo');
        this.controlesCaminhao = document.getElementById('controlesCaminhao');
        this.modalManutencao = document.getElementById('modal-manutencao');
        this.closeModalButton = document.querySelector('.close-button');
        this.formManutencao = document.getElementById('form-manutencao');
        this.historicoListaEl = document.getElementById('historico-lista');
    }

    /**
     * Configura todos os event listeners da aplicação.
     * @private
     */
    adicionarEventListeners() {
        this.painelSelecao.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') this.adicionarVeiculo(e.target.dataset.tipo);
        });
        this.controlesAcoes.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') this.interagir(e.target.dataset.acao);
        });
        this.closeModalButton.addEventListener('click', () => this.fecharModalManutencao());
        window.addEventListener('click', (e) => {
            if (e.target === this.modalManutencao) this.fecharModalManutencao();
        });
        this.formManutencao.addEventListener('submit', (e) => this.registrarManutencao(e));
    }
    
    // ... [O restante do código da classe GaragemApp]
}