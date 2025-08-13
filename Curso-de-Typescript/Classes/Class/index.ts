

/*
    Uma classe Typescript é uma estrutura de programação orientada a objetos que possui um conjunto de propriedades e métodos.

    A CLASSE É UM MODELO PARA CRIAR OBJETOS, permitindo que você defina uma estrutura com propriedades e comportamentos.

    Uma class é uma estrutura que serve como molde (modelo) para criar objetos. Ela define propriedades (características) e métodos (ações) que os objetos terão.

*/

class Pessoa {
    nome: string; //Atributos 
    idade: number; //Atributos

    constructor (nome: string, idade: number){ //O construtor recebe nome e idade como parâmetros e atribui esses valores às propriedades da classe usando this.
        this.nome = nome; //Está dando valor
        this.idade = idade; //Está dando valor
    }
}

/*
    O que é o constructor?

    O constructor é um método especial da classe que INICIALIZA (ou seja, dá valor inicial) para os atributos quando criamos uma nova instância (objeto).

    this.nome = nome → O this se refere ao objeto que está sendo criado.

    Então ele está dizendo: "o nome da nova pessoa será o valor que eu receber no construtor".
*/

const Pessoa1 = new Pessoa('Ana', 24); //Está chamando a class Pessoa e vai passar o parâmetro 

/*

Criando uma nova instância (um objeto específico) da classe Pessoa.

Passando 'Ana' como o nome e 24 como a idade.

Agora Pessoa1 é um objeto que tem:

Pessoa1.nome = 'Ana'

Pessoa1.idade = 24

*/

console.log(Pessoa1.nome);



/* -------------------------------------------------------------------------------------- */



class Pessoa2 {
    nome: string = 'Ana Maria'; //Deixando valor prefixado 
    idade: number = 2008;
}

const Pessoas = new Pessoa('Ana', 24);

console.log(Pessoas.idade);
