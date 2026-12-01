const ids = input.trim().split('\n')

const occ = {};
for (const id of ids) {
    occ[id] = (occ[id] ?? 0) + 1
}

const sorted = Object.entries(occ).sort((a,b) => a[1]-b[1])

const part1 = sorted.slice(sorted.length-3, sorted.length).reduce((a,b) => a * parseInt(b[0]), 1)
const part2 = sorted.slice(0,3).reduce((a,b) => a * parseInt(b[0]), 1)

console.log(part1, part2)
