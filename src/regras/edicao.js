// Etapa 3 (E15): mudanças na agenda, sem rasurar o original.
// Cada função devolve uma lista nova; a lista que ela recebeu fica como estava.
//
// Aqui entram, com export:
//   proximoId(contatos)                     o maior id da lista mais 1
//   adicionarContato(contatos, dados)       uma lista nova, com o contato novo no fim
//   removerContato(contatos, id)            uma lista nova, sem o contato daquele id
//   editarContato(contatos, id, mudancas)   uma lista nova, com aquele contato mudado
//
// O que cada uma recebe e devolve, com exemplos, está no enunciado do Projeto 2.

import { criarContato } from './contato.js';

// O id do próximo contato: o maior id da lista mais 1. Na lista vazia, 1.
export function proximoId(contatos) {
  let maior = 0;
  for (const contato of contatos) {
    if (contato.id > maior) {
      maior = contato.id;
    }
  }
  return maior + 1;
}


// Uma lista nova, com o contato novo no fim. A lista recebida fica como estava.
export function adicionarContato(contatos, dados) {
  const novo = criarContato(proximoId(contatos), dados);
  return [...contatos, novo];
}


// Uma lista nova, sem o contato daquele id.
export function removerContato(contatos, id) {
  return contatos.filter((contato) => contato.id !== id);
}


// Uma lista nova em que o contato daquele id é uma ficha nova, com as mudanças.
// Os outros contatos passam como estão.
export function editarContato(contatos, id, mudancas) {
  return contatos.map((contato) => {
    if (contato.id === id) {
      return { ...contato, ...mudancas };
    }
    return contato;
  });
}
