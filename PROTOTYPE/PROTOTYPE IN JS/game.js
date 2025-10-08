let board = [0, 0, 0, 0, 0, 0, 0, 3, 4, 5, 0, 0, 1, 2, 0, 6, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 4, 6, 0, 0, 6, 5, 0, 1, 3];

function generate2DBoard(board){
    let newBoard = []
    for(let i=0;i<36;i+=6){
        newBoard.push(board.slice(i,i+6));
    }
    return newBoard;
}

let display = ((mat)=>{
    mat.forEach(element => {
        console.log(element);
    });
    console.log('-------------');
})

let grid = generate2DBoard(board);
display(grid);
let row = grid.length;
let col = grid[0].length;

let rHash = Array.from({length:row},()=>new Set());
let cHash = Array.from({length:col},()=>new Set());
let bHash = Array.from({length:row},()=>new Set());

function bIdx(x,y){
    return Math.floor(x/2)*2+Math.floor(y/3);
}

for(let i=0;i<row;i++){
    for(let j=0;j<col;j++){
        rHash[i].add(grid[i][j])
        cHash[j].add(grid[i][j])
        bHash[bIdx(i,j)].add(grid[i][j])
    }
}

console.log('rHash',rHash)
console.log('cHash',cHash)
console.log('bHash',bHash)

function backtrack(r,c){
    if (r === 5 && c === 6) return true;
    else if (c === 6) return backtrack(r+1,0);
    else{
        for(let i=1;i<7;i++){
            if (grid[r][c]==0){
            if( !rHash[r].has(i) && !cHash[c].has(i) && !bHash[bIdx(r,c)].has(i)){
                grid[r][c] = i
                rHash[r].add(i)
                cHash[c].add(i)
                bHash[bIdx(r,c)].add(i)
                if(backtrack(r,c+1)){
                    return true
                } 
                grid[r][c] = 0
                rHash[r].delete(i)
                cHash[c].delete(i)
                bHash[bIdx(r,c)].delete(i)            
            }
        }
        else{
            return backtrack(r,c+1);
        }
        }
    }
}
if (backtrack(0,0)){
    display(grid);
}else{
    console.log('Nehi bhai!')
}