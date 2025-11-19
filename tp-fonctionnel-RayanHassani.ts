// partie 1


let counter = 0 //var globale 

export function add(a: number, b: number): number {
  return a + b
}

// pas pure change = counter
export function increment(): number {
  counter++
  return counter
}

//
console.log("add(2,3) =", add(2, 3))
console.log("increment =", increment())
console.log("increment encore =", increment())

//question 1: add est prévisible car cest toujours la meme chose
// question 2: increment dépend du counter



// partie 2 
export type Student = { name: string; grade: number }

export const student: Student = { name: "Léo", grade: 14 }

export function updateGrade(s: Student, newGrade: number): Student {
  // une copie == modifie l’original
  return { ...s, grade: newGrade }
}

const student2 = updateGrade(student, 18)

console.log("etudiant orgnl :", student)
console.log("etudiant edit :", student2)



// partie 3  
export function applyNTimes(
  f: (x: number) => number,
  n: number,
  x: number
): number {
  if (n <= 0) return x
  return applyNTimes(f, n - 1, f(x))  
}

const double = (x: number) => x * 2

console.log("double x3 =", applyNTimes(double, 3, 1))



// partie 4  

export const nums = [1, 2, 3, 4, 5, 6]

const res = nums
  .filter(n => n % 2 === 0)
  .map(n => n * 2)
  .reduce((acc, v) => acc + v, 0)

console.log("pairs*2 puis somme =", res)


// petites fonctions 
export const sum = (arr: number[]) =>
  arr.reduce((acc, x) => acc + x, 0)

export const average = (arr: number[]) =>
  arr.length === 0 ? 0 : sum(arr) / arr.length

export const product = (arr: number[]) =>
  arr.reduce((acc, x) => acc * x, 1)

console.log("sum:", sum(nums))
console.log("average:", average(nums))
console.log("product:", product(nums))



// partie 5
export const user = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
]

// find
const Adult = user.find(u => u.age >= 18)
console.log("premier majeur :", Adult)

// some et every
const mineur = user.some(u => u.age < 18)
const allAbove10 = user.every(u => u.age > 10)

console.log("mineur ?", mineur)
console.log("tous > 10 ?", allAbove10)


// includes
const names = user.map(u => u.name)

console.log("noms :", names)
console.log("Alice ?", names.includes("Alice"))
console.log("Eve ?", names.includes("Eve"))


// flatMap
const userHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
]

const hobbies = userHobbies.flatMap(u => u.hobbies)
console.log("hobbies:", hobbies)


// sort et slice
const sortedByAge = [...user].sort((a, b) => a.age - b.age)
const twoYoung = sortedByAge.slice(0, 2)

console.log("trié:", sortedByAge)
console.log("2 plus jeunes:", twoYoung)
console.log("origine:", user)