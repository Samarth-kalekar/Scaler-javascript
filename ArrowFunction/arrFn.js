/* arrow function:-

*/
// using the simple function expression 
let test1 = function(){
    console.log(1);
    
}

let test2 = function(a){
    console.log(a+2);
    
}

let test3 = function(a , b){
    console.log(a+b);
    
}
test1();
test2(8);
test3(5,5);
// it will work fine
console.log("*********************************************************************************")

//also we will write code with in 2 types

let code1 = () =>{
    console.log(6)
}
let code2 = (a) =>{
    console.log(a+5);
}
let code3 = (a , b) =>{
    console.log(a + b);
}

code1()
code2(8)
code3(8,6)
console.log("*********************************************************************************")




