// CORRETO
import { GaragemApp } from './classes/GaragemApp.js';

/**
 * Ponto de entrada da aplicação.
 * Aguarda o carregamento completo do DOM para inicializar a classe principal da Garagem.
 * @listens DOMContentLoaded
 */
document.addEventListener('DOMContentLoaded', () => {
    new GaragemApp();
});