import {addsVat,VAT} from "./money.js"
//Exercise1 about map() array method used to creates a new array by transforming every element.

const price=[1000,350,2200,760,800];
const addVat=price.map(function (price){
    return price * .015
})
console.log("With VAT:"addVat)

//Exercise1.1 about filter() array method Select items under some condition

const underThousand = price.filter(function(price){
    return price < 1000;
})
console.log("Under Thousand:" underThousand);

 //Exercise1.2 about reduce() combines all the elements into a single result, such as a total.
 const totalPrice= price.reduce(function(price,total){
    return total + price;
 },0)
console.log("Total Price:",totalPrice)

//Exercise2 about Object.entries() by for...of 
const customer ={name:"Saron",
    city:"Adama",
    balance:4500};

for (const [key,value] of Object.entries(customer)){
    console.log(key, value);
}

//Exercise3 about destructuring Extract object properties easily

const {name, city}=customer;
console.log(name);
console.log(city);
function greet({name}){
    console.log(`Hello,${name}!`);
}
greet(customer);

//Exercise4 about spread add or update the properties of object

const updateCustomer={
    ...customer,
    city:"Addis Ababa",
    phoneNumber: 0912345678,
}
console.log(customer);
console.log(updateCustomer)

const prices=[850,1000,660,2400]

const priceVat = prices.map(function(prices){
    return addsVat(prices)
})
console.log("With a VAT",priceVat)

