// Factorial  
let Fact = 1
function Factorial(Num: number) {
    if (Num >= 0) {
        for (let i = 1; i <= Num; i++) {
            Fact = Fact * i
        }
        console.log(`The Factorial of ${Num} is : `, Fact)
    } else {
        console.log("Negative Number is not accepted")
    }
}
Factorial(5)
Factorial(7)
Factorial(-6)

//Output
// The Factorial of 5 is :  120
// The Factorial of 7 is :  604800
// Negative Number is not accepted