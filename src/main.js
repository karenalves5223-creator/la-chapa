import { iniciaRolagem } from './motion/rolagem.js';
import { iniciaTopo } from './motion/topo.js';
import { iniciaApelidos } from './motion/apelidos.js';
import { iniciaFaixa } from './motion/faixa.js';
import { iniciaSeletores } from './motion/seletor.js';
import { iniciaCardapio } from './motion/cardapio.js';
import { iniciaCasa } from './motion/casa.js';
import { iniciaMural } from './motion/mural.js';

iniciaRolagem();
iniciaTopo();
iniciaApelidos();
iniciaFaixa();
iniciaSeletores();
iniciaCardapio();
iniciaCasa();
iniciaMural();

// a etiqueta "Demonstração" sai de cena quando o nome gigante do rodapé aparece, para não ficar por cima dele
const etiqueta = document.querySelector('.selo-demo');
const gigante = document.querySelector('.rodape__gigante');
if (etiqueta && gigante) new IntersectionObserver(([e]) => { etiqueta.style.opacity = e.isIntersecting ? 0 : 1; }).observe(gigante);
