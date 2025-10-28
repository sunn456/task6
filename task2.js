function introduce() {
console.log(`Nice to meet you! my name is ${this.name} and i am ${this.age} years old`);
}
const person = {

    name: "Marta",
    age: 20,
};
introduce.call(person);