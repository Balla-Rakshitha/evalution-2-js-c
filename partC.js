//10

function counter(){
    let count = 0;
    return function () {
        count += 1;
         return count;
    };
}

const c = counter();
console.log("Q10:", c()); //1
console.log("Q10:", c()); //2
console.log("Q10:", c()); //3

//Q11

function createWallet(initial = 0){
    let balance = initial;
    return {
        addMoney(amount){
            if (typeof amount !== "number" || Number. isNaN(amount)) {
                console.log("addMoney: amount should be greater than 0");
                return;
            }
            if(amount <= 0){
                console.log("addMoney: amount should be greater than 0");
                return;
            }
            balance += amount;               
             console.log("Added ${amount}. New balance: ${balancre}");
            }
            checkBalance() {
                return balance;
            }
        }
    }
    let myWallet = createWallete();
    myWallet.addMoney(500);
    myWallet.addMoney(200);
    console.log("Q11: Balance is $"+ myWallet.checkWallet());
    myWallet.addMoney(-50);
    myWallet.addMoney("ten");

    let w2 = createWallete(1000);
    console.log("Q11 w2 initial:", w2.checkBalance());
    w2.addMoney(250);
}