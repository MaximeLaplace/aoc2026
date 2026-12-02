const ord = { 'r': 0, 'o': 1, 'y': 2, 'g': 3, 'b': 4, 'v': 5 }

const d = (program) => {
    let pos = 0
    let dist = 0

    for (const next of program) {
        const v = ord[next]
        
        if (v > pos) {
            dist += v-pos
            pos = v
        } else {
            dist += v+6-pos
            pos = v
        }
    }

    return dist
}

const c = {'r': 0, 'o': 0, 'y': 0, 'g': 0, 'b': 0, 'v': 0 }
for (const n of input) c[n]++
const bestInput = 'r'.repeat(c.r) + 'v'.repeat(c.v) + 'b'.repeat(c.b) + 'g'.repeat(c.g) + 'y'.repeat(c.y) + 'o'.repeat(c.o)

const part1 = d(input)
const part2 = d(bestInput)

console.log(part1, part2)
