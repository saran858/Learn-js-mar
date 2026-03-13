//before arrow


const add = function(a,b)

{return a * b }



//with arrow 

const add1 = (a,b) => a * b;

const add2 = ()  => a * b;


//arrow function with one parameter

//if a function has only one paramter you can omit the parentheses


const squarewithparanthesis = (x)  => x * x;


//without paranthesis

const square = x => x * x;


//array of objects


const products = [
    {id:1,name:"Mobile",price:2000,category:"Electronics"},
    {id:2,name:"laptop",price:6000,category:"Electronice"},

];

//13/03

const products = [
    {id:1,name:"pen",price:10},
    {id:2, name:"Book",price:50},
    {id:3,name:"Laptop",price:50000}
    
    ];


products.forEach(p => {
    console.log(p.name);
} );


const getproductwithid = products.find(p =>p.id ===2)
console.log(getproductwithid);

products.forEach(p => {
    console.log(p.price);
});

const getnameonly = products.map(p => p.name);
console.log(getnameonly);


    
    
    
    
    





