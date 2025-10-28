function showFullNameAndCity(surname, city) {
    console.log(`Hi everyone!my last name is ${this.name} ${surname} and I am from ${city}`);
}
const user = {
    name: "Mariia"
};
showFullNameAndCity.apply(user, ["Kulyk", "Ternopil"]);