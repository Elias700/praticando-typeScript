

class Pessoa5 {
    nome: string;
    idade: number;

    constructor(nome: string, idade: number){
        this.nome = nome;
        this.idade = idade;
    }

    Ola(){ //Metódo
        return `Me chamo ${this.nome} tenho ${this.idade} anos!`
    }
};

const Pessoa2 = new Pessoa5('Ana Maria', 24);
console.log(Pessoa2.Ola());


/* ------------------------------------------------------------------------------------------------------------- */

class Pessoa {
    nome: string;
    idade: number;

    constructor(nome: string, idade: number){
        this.nome = nome;
        this.idade = idade;
    }

    comer(comida: string){
        return `O ${this.nome} comeu ${comida}`
    }

    felizAniversario(){
        return `O ${this.nome} fez tantos anos ${this.idade + 1}`
    }
}

const Pessoa1 = new Pessoa('Elias', 28);
console.log(Pessoa1.comer('Abacaxi'));
console.log(Pessoa1.felizAniversario());

