let obj= {
    name: 'Avinash',
    age: 34,
    gender: "Male"
}

// console.log(obj)
// console.log(obj.name)
// console.log(Object.keys(obj))
// console.log(Object.values(obj))
// console.log(Object.entries(obj))

// let obj1 = obj
// console.log(obj1)
// obj1.name= "ram"
// console.log(obj)

// let arr= ['apple','manogo','egg','cherry','hen']
// let[first,...rest]=arr
// console.log(arr)
// console.log(first)
// console.log(rest)
// console.log(rest[1])   //Direct want egg

let obj1= {...obj}
obj1.name='avi'
console.log(obj1)
console.log(obj)
