var captain={
    name:'sumit',
    sirname:'kalekar',
    age:23
}
console.log("-----------------------------------------------------------")
console.log("------------------dot notation-------------------")
console.log(captain.name)

console.log("------------------bracket notation-------------------")
console.log(captain['age'])

console.log("------------------array inside the array-------------------")
captain.friends=['satwik','guru','atharv']
console.log(captain)

console.log("------------------object inside the array-------------------")
captain.occupation={
    satwik:"vagitable shop",
    guru:"fitting fashion",
    atharv:'photoshop'
}
console.log(captain)

console.log("------------------call the element from the array-------------------")
console.log(captain.friends[0])

console.log("------------------create nested object-------------------")
captain.occupation.bikes={
    satwik:'hunter',
    guru:'access',
    atharv:'none'
}
console.log(captain)

console.log("------------------call nested value-------------------")
console.log(captain.occupation.bikes.guru)

console.log("------------------update value from outside of the object -------------------")
captain.occupation.bikes.atharv='splender'
console.log(captain)

console.log("------------------addd properties from outside of the object -------------------")
captain.occupation.bikes.amit='unicorn'
console.log(captain)