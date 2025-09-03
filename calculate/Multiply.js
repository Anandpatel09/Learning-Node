console.log("what the fuck u have done!!!")
var y=9;
function Multi(){
var x=10;
var b=20;
console.log(x*b);
};

// module.exports={
//     y:y,
//     Multi:Multi,
// };             ------>  old way



module.exports={ y, Multi };//----> new way