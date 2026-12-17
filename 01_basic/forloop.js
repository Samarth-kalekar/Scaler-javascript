// console.log("------------------------print highest number from array------------------------------")
// let arr=[5,4,8,6,5,8]
// let high=arr[0]

// for(let i=1;i<6;i++){
//     if(arr[i]>high){
//         high=arr[i]
//     }
// } 
// console.log(high)
console.log("------------------------print hello world 10 times------------------------------")

let world = 'hello world'

for(let i =1;i<=10;i++){
    console.log(i,world)
}
console.log("-----------you have an array and want to square each element from the array---------------")

let num = [5,4,9,8,3,6,]
let squares = []
for(let i=0;i<num.length;i++){
    squares.push(num[i]*num[i])
}
console.log(squares)