import { Veiculo } from './Veiculo.js';

/**
 * @class Caminhao
 * @extends Veiculo
 * @classdesc Representa um caminhão com capacidade de carga.
 */
export class Caminhao extends Veiculo {
    /**
     * @param {string} modelo - O modelo do caminhão.
     * @param {string} cor - A cor do caminhão.
     * @param {number} capacidadeCarga - A capacidade máxima de carga em kg.
     */
    constructor(modelo, cor, capacidadeCarga) {
        super(modelo, cor, 'images/caminhao.png', 90);
        this.tipoVeiculo = 'Caminhao';
        this.capacidadeCarga = capacidadeCarga;
        this.cargaAtual = 0;
    }

    /**
     * Adiciona peso à carga atual do caminhão.
     * @param {number} peso - O peso a ser carregado.
     */
    carregar(peso) { /* ... implementação existente ... */ }
    
    /**
     * Retorna informações do veículo, incluindo o status da carga.
     * @returns {string} Informações formatadas do veículo com status da carga.
     * @override
     */
    exibirInformacoes() {
        const infoBase = super.exibirInformacoes();
        return `${infoBase}\nCarga: ${this.cargaAtual}kg / ${this.capacidadeCarga}kg`;
    }
}