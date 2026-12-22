// //hoisting is the difference of normal function and function expresstion

// console.log("-------------------------------the normal function--------------------");


// great()// here in the normal function we can call function before define
// function great(){
//     console.log("it's great");
//  }

console.log("-------------------------------the function expression--------------------------");

console.log(app);// here we cann't call the variable before declear

let app = function(){
    console.log("function expression");
    
}