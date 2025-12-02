const fruits = ['apple' , 'banana' , 'orange']
let total = fruits.length
console.log(total)

//add an item to the end of the array
fruits.push('pineapple')
console.log(fruits)

//remove the last item in the array
fruits.pop()
console.log(fruits)

//add an item to the begining of the array
fruits.unshift('mango')
console.log(fruits)

//remove an item to the begining of the array
fruits.shift()
console.log(fruits)


//add or remove an item from a specific position
fruits.splice(1 , 0, 'e')
console.log(fruits)