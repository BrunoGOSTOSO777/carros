import { Veiculo } from './Veiculo.js';

/**
 * @class CarroEsportivo
 * @extends Veiculo
 * @classdesc Representa um carro esportivo com funcionalidade de turbo.
 */
export class CarroEsportivo extends Veiculo {
     /**
     * @param {string} modelo - O modelo do carro esportivo.
     * @param {string} cor - A cor do carro esportivo.
     */
    constructor(modelo, cor) {
        super(modelo, cor, 'images/carro_esportivo.png', 250);
        this.tipoVeiculo = 'CarroEsportivo';
        this.turboAtivado = false;
    }

    /**
     * Ativa ou desativa o turbo do carro.
     */
    ativarTurbo() { /* ... implementação existente ... */ }
    
    /**
     * Retorna informações do veículo, incluindo o status do turbo.
     * @returns {string} Informações formatadas do veículo com status do turbo.
     * @override
     */
    exibirInformacoes() {
        const infoBase = super.exibirInformacoes();
        const turboStatus = this.turboAtivado ? 'Ativado' : 'Desativado';
        return `${infoBase}\nTurbo: ${turboStatus}`;
    }
}