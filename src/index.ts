//forceful type assertion to get suggestions

let num: any = 55;
console.log((num as string).length)


// any and unknown datatype
let x: any = 10;
let y: unknown = 5;

x = "hello";
y = "hey";
console.log(x.length)
//console.log(y.length) //this throws error without check below with check it works

if (typeof y == "string") {
    console.log(y.length)
}
else {
    console.log("not string")
}


//type never
type gender = "male" | "female";

function test(human: gender) {
    if (human == "male") {
        console.log("male")
    }
    else if(human == "female") {
        console.log("female")
    }
    else{
    //    human //type never
    }
}
test("female");

//interfaces prefered in classes and objects structuring. and type for other unions ,etc
interface chaiorder{
    milk:number,
    masala:number,
    hot:boolean
}

type chaiorder2={
    milk:number,
    masala:number,
    hot:boolean
}

class customer implements chaiorder{
    milk; masala;hot
    constructor(chai:chaiorder2)
    {
    this.milk=chai.milk;
    this.masala=chai.masala;
    this.hot=chai.hot;
    }
}
let cust2=new customer({milk:3,masala:2,hot:false});
console.log(cust2)


// combining 2 types into one 
type typ1={
    username:string,
    occupation:string
}
type typ2={
    age:number,
    gender:"male"|"female"
}
type typ=typ1&typ2;

let obj:typ={username:"bunny",occupation:"student",age:0,gender:"male"}
console.log(obj)


//optional values in type
type profile={
    username:string,
    bio?:string
}
let u1:profile={username:"bunny"};
let u2:profile={username:"bunny",bio:"bio"}

//Readonly values
type rdonly={
    readonly appname:string,
    totaluser:number
}
let u3:rdonly={totaluser:200,appname:"carx"} //once intialized cant be changed
//u3.appname="carx2"; //error


//partial and required in types
type typ3={
    name:string,
    gender:"male"|"female",
    age?:number,
}

const obj1:Partial<typ3>={
    
}
const obj2:Required<typ3>={
    name:"bunny",
    gender:"male",
    age:0
}
console.log("obj1",obj1)
console.log("obj2",obj2)


//pick and omit in types
type portfolio={
    level:number,
    score:number,
    heroname:string,
    herolevel:number
}

type player1=Pick<portfolio,"score"|"heroname">; //pick operation
let obj3:player1={
    score:99,
    heroname:"ken"
}
console.log(obj3)

type player2=Omit<portfolio,"score">; //omit operation
let obj4:player2={
    level:99,
    heroname:"touka",
    herolevel:101
}
console.log(obj4)