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

rows,cols = 6,6

def getRowCol(idx):
    r = idx//6
    c = idx%6
    return (r,c)

def getIdx(row,col):
    return row*6+col

final = []
def backtrack(idx):
    r,c = getRowCol(idx)
    if r == 5 and c == 6:
        final = board[:]
        return True 
    for i in range(c,6):
        pass

'''Checking'''
# print([i for i in board])
# result =[]
# for i in range(6):
#     for j in range(6):
#         #print(board[getIdx(i,j)],end = ' ')
#         result.append(board[getIdx(i,j)])
# print(result)
#print(getRowCol(getIdx(4,3)))

#LET'S DO IT EVERYTHING IN 2D Board!

