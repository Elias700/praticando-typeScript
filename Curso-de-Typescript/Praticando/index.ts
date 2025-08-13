

let num: number;

let num1: number | string;

const car: {
    nome?: string, 
    age: number
} 
    = 
{
    nome: '',
    age: 208
}

const carros: [string | number] = [''];

function Get(nome: string): any{
    return `Meu nome é ${nome}`
}

console.log(Get('Elias Ribeiro'));

enum MES {
    jan = 'janeiro',
    fev = 'fevereiro'
}

type alphanumereic = string | boolean;

let dados: alphanumereic;

dados = '208'

class Pesssoa {
    nome: string;
    age: number

    constructor(nome: string, age: number){
        this.nome = nome,
        this.age = age
    }
}