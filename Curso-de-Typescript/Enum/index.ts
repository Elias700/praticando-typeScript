

//É um agrotinador de dados, esses dados podem ser representados com valores especificos e padronizados.


enum Mes{
    JAN = 'Janeiro',
    FEV = 'Fevereiro',
    MAR = 'Março',
}

console.log(Mes.JAN);


/* ------------------------------------------- */


const pessoa: { nome: string; mesAniversario: string } = {
    nome: 'Dener',
    mesAniversario: Mes.MAR,
}

if (pessoa.mesAniversario === Mes.MAR) {
    console.log(pessoa);
}