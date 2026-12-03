const grid = input.split('\n')

let s = 0
const visited = new Set()

const findSquares = (i,j) => {
    let k=0
    while (true) {
        k++
        if (i+k === grid.length || j+k === grid[0].length) {
            return
        }
        if (
            grid[i][j+k] === '#' &&
            grid[i+k][j] === '#' &&
            grid[i+k][j+k] === '#'
        ) {
            s++
        }
    }
}

for (let i=0; i<grid.length; i++) {
    for (let j=0; j<grid[0].length; j++) {
        if (grid[i][j] === '#') {
            findSquares(i,j)
        }
    }
}

console.log(s)
