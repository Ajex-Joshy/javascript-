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

printName.apply(user,[10,100,1000]);


Function.prototype.myApply = function(obj = {},arr) {
    obj.fn = this;
    let result = obj.fn(...arr);
    delete obj.fn;
    return result;
};

printName.myApply(person,[10,20,30]);