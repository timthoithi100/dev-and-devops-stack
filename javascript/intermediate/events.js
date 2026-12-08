// Event Bubbling, Capturing, and Delegation
// Event Bubbling: When an event occurs on an element, it first runs the handlers on it, then on its parent, then all the way up on other ancestors.
// Event Capturing: The event goes down to the element from the document root. It is the opposite of bubbling.
// Event Delegation: Instead of adding event listeners to specific nodes, you can add a single event listener to a parent node that will fire for all descendants matching a selector.

// The setup — nested elements

<div id="outer">
  Outer
  <div id="inner">
    Inner
    <button id="btn">Click me</button>
  </div>
</div>

// When you click the button, the click doesn't just fire on the button — it travels through the DOM tree in a specific, two-phase sequence.
// Phase 1 — Capturing (top → down): the event starts at the document root and travels down toward the target, passing through #outer, then #inner, before reaching #btn.

// Phase 2 — Bubbling (bottom → up): once the event reaches the actual target (#btn), it then travels back up — #btn → #inner → #outer → document.

// By default, addEventListener listens during the bubbling phase:
document.querySelector('#outer').addEventListener('click', () => console.log('outer'));
document.querySelector('#inner').addEventListener('click', () => console.log('inner'));
document.querySelector('#btn').addEventListener('click', () => console.log('btn'));

// Listening during capturing instead:
// // Using boolean
parent.addEventListener("click", handler, true);

// Using options object (allows combining options like once or passive)
parent.addEventListener("click", handler, { capture: true, once: true });

// Stopping propagation:
document.querySelector('#inner').addEventListener('click', (event) => {
  event.stopPropagation(); // prevents the event from bubbling further up
  console.log('inner');
});
// With this in place, clicking the button would log btn, then inner, but outer would never fire — the bubble was stopped at #inner.

// Event delegation — the practical payoff of understanding bubbling

<ul id="list">
  <li>Apple</li>
  <li>Banana</li>
  <li>Cherry</li>
</ul>

document.querySelector('#list').addEventListener('click', (event) => {
  if (event.target.tagName === 'LI') {
    console.log(`You clicked: ${event.target.textContent}`);
  }
});

// Instead of adding a click listener to each <li>, we add one to the parent <ul>.
// When an <li> is clicked, the event bubbles up to the <ul>, where we can check if the target was an <li> and handle it accordingly.
// This is more efficient, especially for dynamic lists where items may be added or removed.

// event.target is the actual element that was clicked, while event.currentTarget is the element that the event listener is attached to.
// In this case, event.currentTarget would be the <ul> element, while event.target would be the specific <li> that was clicked.

// Exercise:
<div id="parent" style="padding: 20px; background: lightblue;">
  Parent
  <div id="child" style="padding: 20px; background: lightcoral;">
    Child
  </div>
</div>

document.querySelector('#parent').addEventListener('click', () => {
  console.log('parent clicked');
});
document.querySelector('#child').addEventListener('click', (event) => {
  console.log('child clicked');
  event.stopPropagation();
});
// Clicking on the child will log "child clicked" and stop the event from bubbling up to the parent, so "parent clicked" will not be logged.
// Note: If the event.stopPropagation() line is removed, clicking on the child will log both "child clicked" and "parent clicked" due to event bubbling.