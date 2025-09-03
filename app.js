require("./xyz")
// const obj=require("./Multiply") on way
// const {y,Multi}=require("./calculate/Multiply") // using destructuring

// const {sum}=require("./calculate/sum")

const {Multi,sum}=require("./calculate/index")
const data = require("./data.json")

console.log(JSON.stringify(data));
var name= "namste Node js";

var a=10;
var b=20;

console.log(name);
console.log(a+b);


Multi();
sum(3,4);

// console.log(y);// after destructuring


