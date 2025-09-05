class BankAccount {
  constructor(ownerName, accountNumber, balance = 0) {
    this.ownerName = ownerName;
    this.accountNumber = accountNumber;
    this.balance = balance;
  }

  deposit(amount) {
    if (amount <= 0) {
      console.log(" Pul miqdori musbat bo'lishi kerak.");
      return;
    }
    this.balance += amount;
    console.log(`✅ ${amount} so'm qo'shildi. Yangi balans: ${this.balance} so'm`);
  }

  withdraw(amount) {
    if (amount <= 0) {
      console.log("Pul miqdori musbat bo'lishi kerak.");
      return;
    }
    if (amount > this.balance) {
      console.log("Hisobda yetarli mablag' mavjud emas.");
      return;
    }
    this.balance -= amount;
    console.log(` ${amount} so'm yechildi. Yangi balans: ${this.balance} so'm`);
  }

  showBalance() {
    console.log(` ${this.ownerName} ning hisobida: ${this.balance} so'm mavjud.`);
  }
}

const account1 = new BankAccount("Ali Valiyev", "ACC123456");

const account2 = new BankAccount("Dilbar Karimova", "ACC654321");

console.log("\n--- Ali Valiyev hisob harakatlari ---");
account1.deposit(500000);
account1.withdraw(200000);
account1.showBalance();

console.log("\n--- Dilbar Karimova hisob harakatlari ---");
account2.deposit(300000);
account2.withdraw(400000); 
account2.showBalance();
