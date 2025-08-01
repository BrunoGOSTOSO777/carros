/**
 * @class Manutencao
 * @classdesc Representa um registro de manutenção para um veículo.
 */
export class Manutencao {
    /**
     * @param {string} data - A data do serviço no formato YYYY-MM-DD.
     * @param {string} tipo - O tipo de serviço realizado.
     * @param {number} custo - O custo do serviço.
     * @param {string} [descricao=''] - Detalhes adicionais sobre o serviço.
     */
    constructor(data, tipo, custo, descricao = '') {
        this.data = data;
        this.tipo = tipo;
        this.custo = parseFloat(custo) || 0;
        this.descricao = descricao;
    }

    /**
     * Formata os dados da manutenção para uma string de fácil leitura.
     * @returns {string} Uma string formatada descrevendo a manutenção.
     */
    formatarParaExibicao() {
        const dataObj = new Date(this.data + 'T00:00:00');
        const dataFormatada = dataObj.toLocaleDateString('pt-BR');
        return `${this.tipo} em ${dataFormatada} - R$ ${this.custo.toFixed(2)}`;
    }
}