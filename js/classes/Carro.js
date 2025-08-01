import { Veiculo } from './Veiculo.js';

/**
 * @class Carro
 * @extends Veiculo
 * @classdesc Representa um carro comum na garagem.
 */
export class Carro extends Veiculo {
    /**
     * @param {string} modelo - O modelo do carro.
     * @param {string} cor - A cor do carro.
     */
    constructor(modelo, cor) {
        super(modelo, cor, 'images/carro_comum.png', 120);
        this.tipoVeiculo = 'Carro';
    }
}