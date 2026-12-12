// npm run agenda: mostra a agenda no terminal.
// Com uma palavra no fim, busca: npm run agenda mar
import { contatos } from '../data/contatos.js';
import { descreverContato, formatarAniversario } from '../regras/contato.js';
import { buscarContatos, ordenarPorNome } from '../regras/lista.js';

let termo = '';
if (process.argv[2]) {
  termo = process.argv[2];
}
const encontrados = ordenarPorNome(buscarContatos(contatos, termo));

console.log(`Agenda: ${contatos.length} contatos`);
console.log(`Encontrados: ${encontrados.length}`);

for (const contato of encontrados) {
  console.log(descreverContato(contato));
}

