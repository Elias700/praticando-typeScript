
//É utilizado quando retorna um erro ou loops infinitos


const error = ():never => {
    throw new ErrorEvent('Algo deu errado') //Está trazendo um erro e exibindo a mensagem
};

//console.log(error());


/* ------------------------------------------------------------------ */



const loop = (): never => {
    while (true){
        console.log('Olá'); //Vai ficar infinitamente rodando (é um loop infinito)
    }
};

//loop();



/* ------------------------------------------------------------------ */


const validate = (value: string | number) => {
    if (typeof value === 'string') {
        return console.log('É uma string')
    } else if (typeof value === 'number'){
        return console.log('É um number'); 
    }
    console.log(error()); 
}

validate(2008);