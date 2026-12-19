
console.log("-------------------------for-in loop with object---------------------------")
let forin = {
    dfs:'dfsf',
    ggr:'ddsf',
    wewe:'desf'
}

for(obj in forin){
    console.log(obj,"->",forin[obj])
}
console.log("-------------------------for-in loop with array---------------------------")

let arr = [154,'adf',878,4.15]

for (index in arr){
    console.log(index,"->",arr[index])
} 