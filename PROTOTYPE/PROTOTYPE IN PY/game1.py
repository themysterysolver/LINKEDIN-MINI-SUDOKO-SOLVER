from collections import defaultdict
if __name__=="__main__":
    board = [
    0,0,0,0,0,0,
    0,3,4,5,0,0,
    1,2,0,6,5,0,
    0,0,0,0,0,0,
    0,0,2,4,6,0,
    0,6,5,0,1,3
    ]
    '''
    0  1  2  | 3  4  5
    6  7  8  | 9  10 11
    ------------------
    12 13 14 | 15 16 17
    18 19 20 | 21 22 23
    -----------------
    24 25 26 | 27 28 29 
    30 31 32 | 33 34 35
    '''

    '''
    0 | 1           
    -----
    2 | 3 
    -----
    4 | 5
    '''

    rows,cols = 6,6

    def genBoard(board):
        newBoard = []
        for i in range(0, len(board), 6):
            newBoard.append(board[i:i+6])
        return newBoard

    def display(mat):
        for row in mat:
            print(row)
        print('------------------')

    display(genBoard(board))

    grid = genBoard(board)

    rHash = defaultdict(set)
    cHash = defaultdict(set)
    bHash = defaultdict(set)
    
    def bIdx(x,y):
        return x//2*2+y//3
    for i in range(6):
        for j in range(6):
            #print(i,j,end=' ')
            rHash[i].add(grid[i][j])
            cHash[j].add(grid[i][j])
            bHash[bIdx(i,j)].add(grid[i][j])
        #print('\n')
    print('rHash',rHash)
    print('cHash',cHash)
    print('bHash',bHash)

    def backtrack(r,c):
        if r == 5 and c == 6:
            return True
        elif c == 6:
            return backtrack(r+1,0)
        else:
            if grid[r][c]==0:
                for i in range(1,7):
                    if i not in rHash[r] and i not in cHash[c] and i not in bHash[bIdx(r,c)]:
                        grid[r][c] = i
                        rHash[r].add(i)
                        cHash[c].add(i)
                        bHash[bIdx(r,c)].add(i)
                        if backtrack(r,c+1):
                            return True
                        rHash[r].remove(i)
                        cHash[c].remove(i)
                        bHash[bIdx(r,c)].remove(i)
                        grid[r][c] = 0
            else:
                return backtrack(r,c+1)
    if backtrack(0,0):
        display(grid)
    else:
        print('No match found')
    