
//Deixa um dado como opcional, para o valor ser opcional, basta colocar uma INTERROGAÇÃO na frente do parametro.

const fn = (nome: string, idade?: number) => {
    if (!idade) {
        return `Nome: ${nome}, idade: sem valor definido`
    }
        return `Nome: ${nome}, idade: ${idade}`
}

console.log(fn('Ana', 24));
console.log(fn('Ana'));

/* ------------------------------------------------------ */

const pessoa: {nome: string; idade?: number} = {nome: 'Ana'} //Não vai precisar passar a idade porque é opicional.

console.log(pessoa);
