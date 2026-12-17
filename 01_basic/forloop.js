console.log("------------------------print highest number from array------------------------------")
let arr=[5,4,8,6,5,8]
let high=arr[0]

for(let i=1;i<6;i++){
    if(arr[i]>high){
        high=arr[i]
    }
} 
console.log(high)
