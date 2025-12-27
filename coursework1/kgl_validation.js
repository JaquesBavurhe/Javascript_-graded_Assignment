//1.Declaring the variables
const companyName = "Karibu Groceries LTD"
const minimumTonnage = 1000
let isOperational = true
let managerName;
let closedBranches = null;

//2. Using typeOf
console.log(typeof(companyName));
console.log(typeof(minimumTonnage));
console.log(typeof(isOperational));
console.log(typeof(managerName));
console.log(typeof(closedBranches));

//I chose to use let on isOperational, managerName and closedBeanches .. because i expect their values to change 

/*
I chose to use const on companyName and MinimumTonnage
because they are constant values and i dont expect them 
to change
*/

//4 STRING MANIPULATION
let dealerNameInput = " james BOND ";

//remove whitespace
dealerNameInput = dealerNameInput.trim();

console.log(dealerNameInput);

//capitalize first letter of each word
let cleanDealerName = dealerNameInput.split(" ").map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(" ");

console.log(`cleanDealerName: ${cleanDealerName}`);

//validation check
if(cleanDealerName.length >= 2){
    console.log("Valid dealer name");
} else if (cleanDealerName.length !== 0){
    console.log('valid dealer name')
}else{
    console.log("Invalid dealer name");
}


//CONDITIONAL LOGIC AND BUSINESS RULES

let userRole = 'Sales Agent';
let procurementTonnage = 1500;
let produceType = 'Beans';
let costInUgx = '50000';

//8
// Convert cost to Number
let cost = Number(costInUgx);

// Rule implementation
if (userRole === 'Sales Agent') {

    console.error('Error: Sales agents are not allowed to record produce entries.');

} else if (procurementTonnage < 1000) {
    
    console.error('Error: Procurement tonnage must be at least 1000kg.');

} else if (cost < 10000) {

    console.error('Error: Cost must be at least 5 digits (>= 10000 UGX).');

} else {
    console.log('All business rules passed.');
}

//9
if (procurementTonnage >= 1000 && cost >= 10000) {
    console.log('Procurement record valid');
} else {
    console.log('Procurement record invalid');
}


//PART D: Arrays and Produce Management
//10

let kglProduce = ['Beans', 'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans'];

//11

kglProduce.push('Green Peas');

kglProduce.shift();

let hasGNuts = kglProduce.includes('G-nuts');

console.log('Final produce array:', kglProduce);
console.log('Array length:', kglProduce.length);
console.log('G-nuts exists:', hasGNuts);

//12

let branch2Produce = ['Maize', 'Beans'];

let allProduce = kglProduce.concat(branch2Produce);

console.log('All produce:', allProduce);






