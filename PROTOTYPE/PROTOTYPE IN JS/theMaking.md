### EXTRACTION

```javascript []
let mapped = Array.from(arr).map((val,idx)=>val.querySelector('.sudoku-cell-content').innerText!==''?parseInt(val.querySelector('.sudoku-cell-content').innerText):0);

let b = document.querySelectorAll('.sudoku-input-button');

```