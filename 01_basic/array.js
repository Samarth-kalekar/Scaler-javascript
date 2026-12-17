let arr=[12,'sumit',true,12.5]
console.log(arr)

console.log("-----------------------------access an sumit from array------------------------------")
console.log(arr[1],"direct") //1

let a =arr[1]
console.log(a,"asign to 'a' and call 'a'") //2

console.log("-----------------------------replace element true to false from array------------------------------")
console.log(arr)
arr[2]=false
console.log(arr)

console.log("-----------------------------get the length of array------------------------------")
console.log(arr.length)

console.log("-----------------------------inbuild methods of js------------------------------")

console.log("-----------------------------pop method( it can remove element from last of the array)------------------------------")
arr.pop()
console.log(arr)
console.log("-----------------------------push method( it can add element at last the array)------------------------------")
arr.push(13.5)
console.log(arr)
console.log("-----------------------------shift method(it can remove starting element from array)------------------------------")
arr.shift()
console.log(arr)
console.log("-----------------------------unshift method(it can add starting element from array)------------------------------")
arr.unshift(23)
console.log(arr)