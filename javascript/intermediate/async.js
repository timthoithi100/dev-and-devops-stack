// Async JavaScript

// 1. Callbacks — the original approach

// A callback is just a function passed as an argument, to be called later when something finishes.

console.log("Start");

setTimeout(() => {
  console.log("This runs later");
}, 1000);

console.log("End");

// Output order: "Start", "End", then "This runs later" after ~1 second. setTimeout doesn't block — it schedules the callback and JS immediately moves on to the next line.

// Callback hell — the problem callbacks create:

getUser(1, (user) => {
  getPosts(user.id, (posts) => {
    getComments(posts[0].id, (comments) => {
      console.log(comments);
    });
  });
});

//  Each async step nests inside the previous one's callback. This gets unreadable fast, and error handling has to be duplicated at every level.
// This exact pain point is what Promises were built to solve.

// 2. Promises — a value that will exist eventually

// A Promise is an object representing the eventual result of an async operation. It exists in one of three states: Pending, rejected, resolved
// Once a Promise settles (fulfills or rejects), it stays that way permanently — it can never change state again.

const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve("Data loaded!");
    } else {
      reject("Something went wrong");
    }
  }, 1000);
});

promise
  .then((result) => console.log(result))   // runs if resolved
  .catch((error) => console.log(error))    // runs if rejected
  .finally(() => console.log("Done"));     // runs either way

// .then() and .catch() themselves return new Promises, which is what enables chaining, flattening what used to be nested callbacks into a linear sequence

getUser(1)
  .then((user) => getPosts(user.id))
  .then((posts) => getComments(posts[0].id))
  .then((comments) => console.log(comments))
  .catch((error) => console.log("Error at any step:", error));

// One .catch() at the end handles errors from any step in the chain, a huge improvement over duplicating error handling at every nesting level.
// All three requests fire off at once rather than waiting for each other sequentially.
// If any one of them rejects, the whole Promise.all immediately rejects, it's an all-or-nothing tool.

// 'Promise.allSettled' is the variant that waits for all of them regardless of individual failures.

// 3. async/await — Promises with synchronous-looking syntax

// This is syntactic sugar over Promises, same mechanism underneath, but reads top-to-bottom like regular synchronous code:

async function loadData() {
  try {
    const user = await getUser(1);
    const posts = await getPosts(user.id);
    const comments = await getComments(posts[0].id);
    console.log(comments);
  } catch (error) {
    console.log("Error:", error);
  }
}

// async before a function makes it always return a Promise, even if you just return a plain value inside it.
// await can only be used inside an async function (with one narrow exception: top-level await in ES modules).
// It pauses execution of that function until the Promise settles — but critically, it does not block the rest of the program; other code elsewhere keeps running.
// Error handling goes back to familiar try/catch instead of .catch() chains.

// Sequential vs. concurrent await — a common performance trap
// Sequential — SLOW, each waits for the previous to finish
async function slow() {
  const a = await fetchA(); // waits here
  const b = await fetchB(); // then waits here
  return [a, b];
}

// Concurrent — FAST, both fire at the same time
async function fast() {
  const [a, b] = await Promise.all([fetchA(), fetchB()]);
  return [a, b];
}

// If fetchA and fetchB don't depend on each other's results, awaiting them one at a time wastes time unnecessarily
// Promise.all starts both immediately and waits for whichever finishes last, rather than waiting for each in sequence