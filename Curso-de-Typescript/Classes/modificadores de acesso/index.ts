
//Modificadores de acesso

/*
    public - Pode ser acessado tanto pela MESMA CLASSE, CLASSES FILHAS e OUTRAS CLASSES.

    protected - Pode ser acessado pela MESMA CLASSE e CLASSES FILHAS, não pode ser acessado por outras classes.

    private - Pode ser acessada somente pela PRÓPRIA CLASSE. Para indentificar que é private além do nome usa-se o _.

*/

// ( public ( protected (ptivate) ) )



//Exemplo de public -------------------------------------------------------

class Car {
    public brand: string;
  
    constructor(brand: string) {
      this.brand = brand;
    }
  
    public showBrand(): void {
      console.log(`The brand is ${this.brand}.`);
    }
}
  
const myCar = new Car('Toyota');
console.log(myCar.brand); // Acessando publicamente
myCar.showBrand();        // Chamando método publicamente

//public pode ser acessado de qualquer lugar: dentro e fora da classe, fora da classe, por intância e por herança.
  




//Exemplo de protected --------------------------------------------------

class Vehicle {
    protected speed: number;
  
    constructor(speed: number) {
      this.speed = speed;
    }
  
    protected showSpeed(): void {
      console.log(`Speed: ${this.speed} km/h.`);
    }
}
  
class Bike extends Vehicle {
    constructor(speed: number) {
      super(speed);
    }
  
    public displaySpeed(): void {
      this.showSpeed(); // Pode acessar método protected
    }
}
  
const myBike = new Bike(40);
// console.log(myBike.speed); // ❌ Erro! 'speed' é protected
myBike.displaySpeed();       // ✅ Ok, acessando dentro de método public
  

//protected pode ser acessado dentro da classe ou nas classes filhas (herança) ou (subclasses), mas não fora delas.



//Exemplo de private ---------------------------------------------------

class Account {
    private balance: number;
  
    constructor(balance: number) {
      this.balance = balance;
    }
  
    private showBalance(): void {
      console.log(`Balance: $${this.balance}`);
    }
  
    public revealBalance(): void {
      this.showBalance(); // Pode chamar método private internamente
    }
}
  
const myAccount = new Account(1000);
// console.log(myAccount.balance); // ❌ Erro! 'balance' é private
myAccount.revealBalance();         // ✅ Ok, método público chama o private internamente
  

//private só pode ser acessado dentro da própria classe.