# What is Event Bubbling?

When you click on an element, the event bubbles up from the clicked element to its parent, then grandparent, and so on until it reaches the document root.

```text
button -> div -> body -> html -> document
```

## Example

```js
<div id="grandparent" style="padding: 20px; background: lightblue;">
  Grandparent
  <div id="parent" style="padding: 20px; background: lightgreen;">
    Parent
    <button id="child">Click Me!</button>
  </div>
</div>

<script>
// Clicking the button triggers ALL three listeners
document.getElementById("child").addEventListener("click", () => {
    console.log("Child clicked"); // Runs 1st
});

document.getElementById("parent").addEventListener("click", () => {
    console.log("Parent clicked"); // Runs 2nd (bubbled up)
});

document.getElementById("grandparent").addEventListener("click", () => {
    console.log("Grandparent clicked"); // Runs 3rd (bubbled up)
});

// Output when clicking button:
// "Child clicked"
// "Parent clicked"
// "Grandparent clicked"
</script>
```

## Stop Bubbling

```js
<div id="parent" style="padding: 20px; background: orange;">
  Parent
  <button id="child">Click to Stop Bubbling</button>
</div>

<script>
document.getElementById("child").addEventListener("click", function(event) {
    event.stopPropagation(); // Stops bubbling to parent
    console.log("Child clicked - bubbling stopped!");
});

document.getElementById("parent").addEventListener("click", () => {
    console.log("Parent clicked"); // This WON'T run
});

// Output: Only "Child clicked - bubbling stopped!"
</script>
```

## Event Delegation (Best Practice)

Listen on parent to handle all children (including dynamically added ones):

```js
<ul id="list">
  <li>Item 1</li>
  <li>Item 2</li>
</ul>

<script>
// ONE listener handles ALL items (even dynamically added!)
document.getElementById('list').addEventListener('click', function(e) {
  if(e.target.tagName === 'LI') {
    e.target.remove(); // Delete clicked item
  }
});

// Add new item - it works automatically!
document.getElementById('addBtn').onclick = () => {
  const li = document.createElement('li');
  li.textContent = 'New item';
  document.getElementById('list').appendChild(li);
};
</script>
```
