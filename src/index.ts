//union and custom anotation/datatype

function greet(name : string|boolean): string
{
    return `Hello,${name}`;
}


let username:string|boolean="bunny";
username=false;
console.log(greet(username));

//custom anotation
let api:"success"|"pending"|"error";
api='pending';