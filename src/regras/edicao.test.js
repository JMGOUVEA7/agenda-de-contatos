import { contatos } from '../data/contatos.js';
import { proximoId, adicionarContato, removerContato, editarContato } from './edicao.js';

const rafaela = {
  nome: 'Rafaela Lopes',
  telefone: '(11) 91234-5678',
  email: '',
  grupo: 'amigos',
  aniversario: null,
};


// teste proximoId

test('proximoId é o maior id mais 1', () => {
  expect(proximoId(contatos)).toBe(16);
  expect(proximoId([{ id: 3 }, { id: 9 }, { id: 5 }])).toBe(10);
  expect(proximoId([])).toBe(1);
});


// teste adicionarContato

test('adicionarContato põe a Rafaela no fim, com o id 16', () => {
  const nova = adicionarContato(contatos, rafaela);
  expect(nova.length).toBe(16);
  expect(nova[15].id).toBe(16);
  expect(nova[15].nome).toBe('Rafaela Lopes');
});

test('adicionarContato não muda a lista recebida', () => {
  adicionarContato(contatos, rafaela);
  expect(contatos.length).toBe(15);
});

// teste removerContato

test('removerContato tira o Bruno, de id 2', () => {
  const nova = removerContato(contatos, 2);
  expect(nova.length).toBe(14);
  expect(nova[1].nome).toBe('Helena Martins');
});

test('removerContato não muda a lista recebida', () => {
  removerContato(contatos, 2);
  expect(contatos.length).toBe(15);
  expect(contatos[1].nome).toBe('Bruno Carvalho');
});


// teste editarContato

test('editarContato muda só o que veio nas mudanças', () => {
  const nova = editarContato(contatos, 2, { grupo: 'trabalho' });
  expect(nova[1].grupo).toBe('trabalho');
  expect(nova[1].nome).toBe('Bruno Carvalho');
});

test('editarContato não rasura o original', () => {
  const nova = editarContato(contatos, 2, { grupo: 'trabalho' });
  expect(contatos[1].grupo).toBe('amigos');
  expect(nova[0]).toBe(contatos[0]);
});
