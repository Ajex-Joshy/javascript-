let user = {
    name : 'Elon'
};
let person = {
    name : 'Ajex'
};
function printName(n1,n2,n3) {
    console.log(this.name);
    console.log(n1,n2,n3);
}

printName.call(user,10,100,1000);

Function.prototype.myCall = function(obj = {},...args) {
    obj.fn = this;
    let result =  obj.fn(...args);
    delete obj.fn;
    return result;
};
printName.myCall(person,20,30,40);
