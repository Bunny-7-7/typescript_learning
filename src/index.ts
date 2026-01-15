// type narrowing using if else
type Bodytype="suv"|"sedan"|"hatchback";
type car={
    bodytype:Bodytype,
    wheelbase:number,
    weight:number,
    engine:number
}
const mySuv:car={bodytype:"suv",wheelbase:4000,weight:2000,engine:2.4};
vehicle(mySuv);
function vehicle(x:car){
    if(x.bodytype=="suv")
    {
        console.log(`its a heavy boxy car with powerful engine ${x.engine} and a weight of ${x.weight}`)
    }
    else if(x.bodytype=='sedan')
    {
         console.log(`its a low clearence car with more luxury engine of ${x.engine} and a weight of ${x.weight}`)
    }
}
function vehicleSwitch(x:car){
    switch (x.bodytype) {
        case "suv":
                console.log(`its a heavy boxy car with powerful engine ${x.engine} and a weight of ${x.weight}`)
            break;
            case "sedan":
                console.log(`its a low clearence car with more luxury engine of ${x.engine} and a weight of ${x.weight}`)
                break;
    }
}


// type narrowing using "typeof"
function printvalue(val:string|number)
{
    if(typeof(val)=='string')
    {
        console.log("its a string:",val.toUpperCase())
    }
    else{
        console.log("is a number:",val*2)
    }
}
printvalue('bunny');



// type narrowing using in in object
type human={
    height:number,
    weight:number,
    color:'white'|'black'|'brown',
    type:"asian"|"italian"|"british"
}

const bunny:human={
    height:6.2,
    weight:85,
    color:"brown",
    type:"asian",
}

function checkHuman(human:human){
    if("type" in human)
    {
        console.log(human.color);
    }
}
checkHuman(bunny);


// type narrowing using "instanceof" in class
class worker{
name:string="ram";
occupation:string="farmer";
}
type levels="l1"|"l2"|"l3";
class manager{
    managerName:string;
     managerLevel:levels;
     constructor(name:string,level:levels)
     {
        this.managerName=name;
        this.managerLevel=level;
     }
}
const emp1=new worker;
const mngr1=new manager("jimmy","l2");

function printclass(val:object)
{
    if(val instanceof worker)
    {
        console.log("workername",val.name)
    }
    else if(val instanceof manager){
        console.log("managername",val.managerName)
    }
}

printclass(mngr1)




