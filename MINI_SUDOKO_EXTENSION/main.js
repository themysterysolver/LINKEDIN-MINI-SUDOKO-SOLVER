document.getElementById("pop").addEventListener("click", async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        function: solveIt
    });
});

async function solveIt() {
    let arr = document.querySelectorAll('.sudoku-cell');
    let board = Array.from(arr).map((val,idx)=>val.querySelector('.sudoku-cell-content').innerText!==''?parseInt(val.querySelector('.sudoku-cell-content').innerText):0);

    let b = document.querySelectorAll('.sudoku-input-button');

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
    //display(grid);
    let row = grid.length;
    let col = grid[0].length;

    let rHash = Array.from({length:row},()=>new Set());
    let cHash = Array.from({length:col},()=>new Set());
    let bHash = Array.from({length:row},()=>new Set());

    function bIdx(x,y){
        return Math.floor(x/2)*2+Math.floor(y/3);
    }

    let locked = new Set();

    for(let i=0;i<row;i++){
        for(let j=0;j<col;j++){
            if(grid[i][j]!==0){
                locked.add(`${i},${j}`)
                rHash[i].add(grid[i][j])
                cHash[j].add(grid[i][j])
                bHash[bIdx(i,j)].add(grid[i][j])
            }
            
        }
    }

    //console.log('rHash',rHash)
    //console.log('cHash',cHash)
    //console.log('bHash',bHash)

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
    function delay(ms){
        return new Promise(resolve=>setTimeout(resolve,ms));
    }


    async function solveAndClick(){
        if (backtrack(0,0)){
        display(grid);
        for(let i=0;i<row;i++){
            for(let j=0;j<col;j++){
                if(locked.has(`${i},${j}`)){
                    continue
                }else{
                    let idx = rcToIdx(i,j)
                    await clickIdx(idx);
                    await delay(100);
                    await clickNumber(grid[i][j]);
                    await delay(100);
                }
            }
        }

        }else{
            alert('Not solvable!Try a valid mini game!')
        }
    }
    solveAndClick();



    function rcToIdx(r,c){
        return r*6+c;
    }



    function clickElement(element){
        return new Promise(async resolve=>{
            let down=new MouseEvent("mousedown",{bubbles:true,cancelable:true});
            let up=new MouseEvent("mouseup",{bubbles:true,cancelable:true});
            let click=new MouseEvent("click",{bubbles:true,cancelable:true});
            element.dispatchEvent(down);
            element.dispatchEvent(up);
            element.dispatchEvent(click);
            resolve();
        });
    }

    function clickIdx(idx){
        let el = arr[idx];
        return clickElement(el);
    }

    function clickNumber(num){
        let el = b[num-1];
        return clickElement(el);
    }
}