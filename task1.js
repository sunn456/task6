const user = {
name: "Diana",
age: 26,
greet() {
console.log(`Hi my name is ${this.name} and I am ${this.age} years old`);
},
};
const greetUser = user.greet;
const boundGreet = greetUser.bind(user);
boundGreet(); 
