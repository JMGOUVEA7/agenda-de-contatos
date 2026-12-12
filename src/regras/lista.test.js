import { contatos } from '../data/contatos.js';
import { nomesDosContatos, buscarPorId, buscarContatos,ordenarPorNome } from './lista.js';


// teste nomesDosContatos

test('nomesDosContatos devolve os 15 nomes, na ordem da lista', () => {
  const nomes = nomesDosContatos(contatos);
  expect(nomes.length).toBe(15);
  expect(nomes[0]).toBe('Mariana Souza');
});

test('nomesDosContatos de uma lista com dois contatos', () => {
  expect(nomesDosContatos([contatos[0], contatos[1]])).toEqual(['Mariana Souza', 'Bruno Carvalho']);
});


// teste buscarPorId

test('buscarPorId acha o Álvaro, de id 4', () => {
  expect(buscarPorId(contatos, 4).nome).toBe('Álvaro Mendes');
});

test('buscarPorId de um id que não existe: undefined', () => {
  expect(buscarPorId(contatos, 99)).toBe(undefined);
});


// teste buscarContatos
// Os ids de uma lista de contatos: deixa os resultados fáceis de comparar.
const ids = (lista) => lista.map((contato) => contato.id);

test.each([
  ['ana', [1, 5, 7]],
  ['MAR', [1, 3, 15]],
  ['9876', [1, 10, 11]],
  ['zé', []],
])('buscarContatos com "%s"', (termo, esperado) => {
  expect(ids(buscarContatos(contatos, termo))).toEqual(esperado);
});

test('buscarContatos com termo vazio devolve todos', () => {
  expect(buscarContatos(contatos, '   ').length).toBe(15);
});


//teste ordenarPorNome

test('ordenarPorNome com os contatos devolve em ordem alfabetica', () => {
  expect(nomesDosContatos(ordenarPorNome(contatos))).toEqual(["Álvaro Mendes", 
    "Ana Beatriz Costa", 
    "Bruno Carvalho", 
    "Carla Dias", 
    "Daniel Rocha", 
    "Érica Nogueira", 
    "Fernanda Lima", 
    "Gustavo Pereira", 
    "Helena Martins", 
    "João Pedro Alves", 
    "Juliana Ribeiro", 
    "Marcos Teixeira", 
    "Mariana Souza", 
    "Paula Fernandes", 
    "Rafael Gomes",
      ])
})

test('ordenarPorNome não altera os contatos originais', () => {
  const original = [...contatos];
  ordenarPorNome(contatos);
  expect(contatos).toEqual(original);
});