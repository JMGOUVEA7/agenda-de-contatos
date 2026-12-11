// Etapa 1 (E13): a ficha de um contato.
//
// Aqui entram, com export:
//   criarContato(id, dados)       a ficha nova, com os textos limpos e favorito: false
//   descreverContato(contato)     'Mariana Souza, (11) 98765-4321, Amigos'
//   formatarAniversario(contato)  '30/10', ou 'sem data'
//
// O que cada uma recebe e devolve, com exemplos, está no enunciado do Projeto 2.


// A ficha de um contato novo. Os textos perdem os espaços das pontas,
// e todo contato novo começa fora dos favoritos.
export function criarContato(id, dados) {
  return {
    id: id,
    nome: dados.nome.trim(),
    telefone: dados.telefone.trim(),
    email: dados.email.trim(),
    grupo: dados.grupo,
    aniversario: dados.aniversario,
    favorito: false,
  };
}


// O nome de cada grupo, do jeito que aparece na tela.
const NOMES_DOS_GRUPOS = {
  familia: 'Família',
  amigos: 'Amigos',
  trabalho: 'Trabalho',
};

// Uma linha com o nome, o telefone e o grupo: 'Mariana Souza, (11) 98765-4321, Amigos'.
export function descreverContato(contato) {
  const grupo = NOMES_DOS_GRUPOS[contato.grupo];
  return `${contato.nome}, ${contato.telefone}, ${grupo}`;
}

// função que devolve o aniversário em texto, como 30/10
export function formatarAniversario(contato) {
    if (contato.aniversario === null){
        return 'sem data'
    } 
    else {
        return `${String(contato.aniversario.dia).padStart(2, '0')}/${String(contato.aniversario.mes).padStart(2, '0')}`
    }
}