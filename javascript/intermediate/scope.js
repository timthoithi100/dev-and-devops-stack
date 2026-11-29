// Scope - The context in which variables and functions are accessible in your code.

// Levels of scope

let globalVar = "I'm global"; // accessible everywhere in the file/module

function outer() {
  let functionVar = "I'm function-scoped"; // only accessible inside outer()

  if (true) {
    let blockVar = "I'm block-scoped"; // only accessible inside this if-block
    console.log(globalVar);   // ✅ accessible — outer scopes are visible
    console.log(functionVar); // ✅ accessible
  }

  console.log(blockVar); // ❌ ReferenceError — blockVar doesn't exist out here
}

// Closures - A closure is what happens when an inner function "remembers" variables
// from the scope it was created in, even after that outer function has already
// finished running and would normally have its variables cleaned up.

function makeCounter() {
  let count = 0; // this variable would normally disappear once makeCounter() returns

  return function() {
    count++;
    return count;
  };
}

const counter = makeCounter(); // makeCounter() has already finished executing
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3

// The inner function we returned still holds a reference to that exact count variable,
// so JS keeps it alive in memory instead of cleaning it up.

// Closures enable private state

function createBankAccount(initialBalance) {
  let balance = initialBalance; // "private" — no way to access it except through these functions

  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      if (amount > balance) {
        console.log("Insufficient funds");
        return balance;
      }
      balance -= amount;
      return balance;
    },
    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount(100);
console.log(account.deposit(50));  // 150
console.log(account.withdraw(30)); // 120
console.log(account.balance);      // undefined — no direct access, it's truly private

// There's no way to reach balance from outside except through the three functions provided

// Closures and Loops with var

// A common pitfall with closures is when they are used inside loops, especially with var.
// Because var is function-scoped, all the closures created in the loop will share the same variable.

function createFunctions() {
  const fns = [];
  for (var i = 0; i < 3; i++) {
    fns.push(function() { return i; });
  }
  return fns;
}

const fns = createFunctions();
console.log(fns[0]()); // 3
console.log(fns[1]()); // 3
console.log(fns[2]()); // 3