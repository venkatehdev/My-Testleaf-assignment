let First: number = 0
let Second: number = 1
let Third: number
function Fibonacci(Num: number) {
    for (let i = 0; i < Num; i++) {
        console.log(First)   //Starting from first value 
        Third = First + Second   // Adding the Above 2 values
        First = Second          // Ordering the first and second value 
        Second = Third

    }
}
Fibonacci(20)