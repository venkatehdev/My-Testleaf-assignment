//Enum HA
// Declaring the Enum types
enum Environment {
    Local = "LOCAL",
    Development = "DEVELOPMENT",
    Staging = "STAGING",
    Production = "PRODUCTION"
}
//Function with the enum declared datatypes (With Void)
function runTests(Environmenttype: Environment): void {
    console.log(`Tests running in ${Environmenttype} environment`)

}
// Passing the Argument to the function runTests and storing it in the variable 
let result = runTests(Environment.Local)
console.log(result)                         // Printing the result to check the void return data type (Undefined)
runTests(Environment.Production)  //Passing the arugument 
runTests(Environment.Development)


//Output
// Tests running in LOCAL environment
// undefined
// Tests running in PRODUCTION environment
// Tests running in DEVELOPMENT environment