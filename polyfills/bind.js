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

const p1 = printName.bind(user,10,100,1000);
p1();


Function.prototype.myBind = function(obj = {},...args) {
    obj.fn = this;
    function func(...newArgs) {
        let result = obj.fn(...args,...newArgs);
        delete obj.fn;
        return result;
    }
    return func;
};

const p2 = printName.myBind(person,1);
p2(2,3);