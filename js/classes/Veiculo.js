import { Manutencao } from './Manutencao.js';

/**
 * @class Veiculo
 * @classdesc Classe base para todos os veículos da garagem.
 */
export class Veiculo {
    /**
     * @param {string} modelo - O modelo do veículo.
     * @param {string} cor - A cor do veículo.
     * @param {string} imagem - O caminho para a imagem do veículo.
     * @param {number} velocidadeMaxima - A velocidade máxima que o veículo pode atingir.
     */
    constructor(modelo, cor, imagem, velocidadeMaxima) {
        this.id = `veiculo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        this.modelo = modelo;
        this.cor = cor;
        this.imagem = imagem;
        this.velocidadeMaxima = velocidadeMaxima;
        this.ligado = false;
        this.velocidade = 0;
        this.historicoManutencao = [];
    }

    /**
     * Liga o veículo se ele estiver desligado.
     */
    ligar() { /* ... implementação existente ... */ }
    
    /**
     * Desliga o veículo se ele estiver ligado e parado.
     */
    desligar() { /* ... implementação existente ... */ }
    
    /**
     * Aumenta a velocidade do veículo se ele estiver ligado.
     */
    acelerar() { /* ... implementação existente ... */ }

    /**
     * Diminui a velocidade do veículo.
     */
    frear() { /* ... implementação existente ... */ }
    
    /**
     * Toca o som da buzina.
     */
    buzinar() { /* ... implementação existente ... */ }
    
    /**
     * Retorna uma string com as informações atuais do veículo.
     * @returns {string} Informações formatadas do veículo.
     */
    exibirInformacoes() {
        const statusTexto = this.ligado ? 'Ligado' : 'Desligado';
        return `Modelo: ${this.modelo}\nCor: ${this.cor}\nStatus: ${statusTexto}\nVelocidade: ${this.velocidade} km/h`;
    }

    /**
     * Adiciona um registro de manutenção ao histórico do veículo.
     * @param {Manutencao} manutencao - Uma instância da classe Manutencao.
     * @returns {boolean} True se a manutenção foi adicionada, false caso contrário.
     */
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