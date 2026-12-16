// Tudo o que é da marca: nome, contatos, o cardápio dos painéis e os cartões do mural.
// Nome, endereço, horário, WhatsApp e fotos vêm do Instagram da La Chapa (@lachapacamacari), visto em 16/12/2026.
// Eles não têm cardápio online com preços: os nomes dos lanches descrevem o que aparece nas fotos e os preços
// ficam "R$ —" até a casa mandar o cardápio. Troque aqui quando chegar.
const ZAP = '5571993470631';
const pedeNoZap = (texto) => `https://wa.me/${ZAP}?text=${encodeURIComponent(texto)}`;

export const MARCA = {
  nome: 'La Chapa',
  razao: 'La Chapa Hamburgueria & Dogueria',
  endereco: 'Av. Sul, 128, Loja 1, Inocoop, Camaçari, BA',
  cidade: 'Camaçari, BA',
  horario: 'todo dia · 17h às 23h',
  instagram: '@lachapacamacari',
  instagram_link: 'https://www.instagram.com/lachapacamacari/',
  whatsapp: `https://wa.me/${ZAP}`,
  pedido: pedeNoZap('Oi, La Chapa! Quero fazer um pedido.'),
};

export const CARDAPIO = [
  {
    id: 'hamburgueres', titulo: 'Hambúrgueres', pedir: 'hambúrguer', cor: 'cheddar',
    pedido: pedeNoZap('Oi, La Chapa! Quero pedir um hambúrguer.'),
    itens: [
      { id: 'cebola-bacon', nome: 'Cebola & Bacon', linha: 'com cebola roxa',
        ingredientes: ['pão com gergelim', 'carne na chapa', 'queijo', 'cebola roxa', 'bacon', 'alface'],
        selos: ['R$ —', 'o da foto do cartaz'], pecas: ['cebola-roxa', 'bacon', 'pao', 'alface', 'carne', 'bacon', 'cebola-roxa'] },
      { id: 'cheddar', nome: 'Cheddar', linha: 'cheddar cremoso',
        ingredientes: ['pão com gergelim', 'carne na chapa', 'cheddar cremoso', 'bacon em cubos', 'maionese'],
        selos: ['R$ —', 'cheddar que escorre'], pecas: ['cheddar', 'bacon', 'pao', 'maionese', 'carne', 'cheddar', 'bacon'] },
      { id: 'classico', nome: 'Clássico', linha: 'cebola na chapa',
        ingredientes: ['pão com gergelim', 'carne na chapa', 'queijo', 'cebola na chapa', 'maionese'],
        selos: ['R$ —', 'impossível resistir'], pecas: ['cebola-roxa', 'cheddar', 'pao', 'maionese', 'carne', 'cheddar', 'cebola-roxa'] },
    ],
  },
  {
    id: 'dogs-e-batata', titulo: 'Dog e batata', pedir: 'dog ou batata', cor: 'pao',
    pedido: pedeNoZap('Oi, La Chapa! Quero pedir um dog / uma batata.'),
    itens: [
      { id: 'dog', nome: 'Dog', linha: 'com molho da casa',
        ingredientes: ['pão macio', 'salsicha', 'molho cremoso por cima'],
        selos: ['R$ —', 'da dogueria'], pecas: ['tomate', 'maionese', 'maionese', 'tomate', 'tomate', 'maionese', 'tomate'] },
      { id: 'batata', nome: 'Batata frita', linha: 'na cestinha',
        ingredientes: ['batata frita', 'servida na cestinha', 'boa pra dividir'],
        selos: ['R$ —', 'pra dividir'], pecas: ['maionese', 'tomate', 'tomate', 'maionese', 'tomate', 'tomate', 'maionese'] },
    ],
  },
  {
    id: 'drinks', titulo: 'Drinks', pedir: 'drink', cor: 'carvao',
    pedido: pedeNoZap('Oi, La Chapa! Quero saber dos drinks.'),
    itens: [
      { id: 'drink-verde', nome: 'Drink verde', linha: 'com bastante gelo', ingredientes: ['taça de drink', 'muito gelo', 'sabor a confirmar com a casa'],
        selos: ['R$ —', 'gelado'], pecas: ['limao-rodela', 'limao', 'limao', 'limao-rodela', 'limao-rodela', 'limao', 'limao-rodela'] },
      { id: 'drink-branco', nome: 'Drink cremoso', linha: 'da casa', ingredientes: ['taça de drink', 'bem gelado', 'sabor a confirmar com a casa'],
        selos: ['R$ —', 'da casa'], pecas: ['limao', 'limao-rodela', 'limao-rodela', 'limao', 'limao', 'limao-rodela', 'limao'] },
    ],
  },
];

export const FAIXA = [
  ['Burger', 'Na chapa', 'Cheddar', 'Bacon', 'Dog', 'Batata', 'Drinks'],
  ['Impossível resistir', 'Inocoop', 'Cebola roxa', 'Delivery', 'Gergelim', 'Todo dia', 'La Chapa'],
];

export const MURAL = ['01', '02', '03', '04', '05', '06'];
// na versão de um arquivo só, as imagens vêm embutidas em window.__IMG; no projeto normal, de public/img/
const img = (p) => globalThis.__IMG?.[p] ?? p;
export const cartao = (n) => img(`./img/mural/${n}.webp`);
export const produto = (id) => img(`./img/produtos/${id}.webp`);
export const miniatura = (id) => img(`./img/produtos/${id}-p.webp`);
export const peca = (nome) => img(`./img/pecas/${nome}.webp`);
