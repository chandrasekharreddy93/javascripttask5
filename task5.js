// Task 1: Employee Salary Problem

function yearlysalary(monthlysalary){
    let totalsalary=monthlysalary*12;
    return totalsalary;
}

//console.log(`Yearly Salary : ₹${yearlysalary(45000)}`);
let salary = yearlysalary(45000);
console.log("Yearly Salary : ₹",salary);

console.log("---------------------------");

// Task 2: Student Pass or Fail

function studentmarks(marks){
    if(marks>=35){
        console.log("Pass");
        
    }else{
        console.log("Fail");
        
    }
}

studentmarks(36);

console.log("---------------------------");

// Task 3: Food Bill

function foodorder(price,quantity){
    let totalbill=price*quantity;
    return totalbill;
}

//console.log(`Total Bill : ₹${foodorder(180,3)}`);
let totalfoodbill=foodorder(180,3);
console.log("Total Bill : ₹",totalfoodbill);

console.log("---------------------------");

// Task 4: Welcome Employee

function welcomeemployee(name,department){
    console.log(`Welcome ${name}`);
    console.log(`Department : ${department}`);
    
}

welcomeemployee("chandrasekharreddy","Full Stack Developer");

console.log("---------------------------");

// Task 5: Shopping Discount

function shoppingdiscount(price,discount){
    let totalamount=price-discount;
    return totalamount;
}

//console.log(`Total Amount : ₹${shoppingdiscount(5000,500)}`);
let totalshoppingbill=shoppingdiscount(5000,500);
console.log("Total Amount : ₹",totalshoppingbill);

console.log("---------------------------");

// Task 6: Company Login

function dashboard(){
    console.log("Loading Dashboard...");
    
}

function login(callback){
    console.log("Login Successful");
    callback();
    
}

login(dashboard);

console.log("---------------------------");

// Task 7: Food Delivery

function preparefood(nextstep){
    console.log("Preparing Food");
    nextstep();
}

function delivery(){
    console.log("Out for Delivery");
    console.log("Delivered");
    
}

function ordered(){
    console.log("Order Received");
    preparefood(delivery);
    
}

ordered();

console.log("---------------------------");

// Task 8:  Lucky Draw

function* coupons(){
    yield "10%";
    yield "20%";
    yield "50%";
    yield "Better Luck Next Time";
}

let ecomm=coupons();
console.log(ecomm.next().value);
console.log(ecomm.next().value);
console.log(ecomm.next().value);
console.log(ecomm.next().value);

console.log("---------------------------");

// Task 9: Employee Bonus

function employeebonus(salary){
    return function(extrabonus){
        let totalsalary=salary+extrabonus;
        console.log(`Total Salary : ${totalsalary}`);
        
    }

}
employeebonus(50000)(5000);

console.log("---------------------------");

// Task 10: Merge Employee Details

let employeepersonal={
    name:"chandra",
    age:22,
    weight:70
}

let employeeoffice={
    id:"stk-26-2862",
    department:"developer",
    company:"stackly"

}

let employee={
    ...employeepersonal,...employeeoffice
}

console.log(employee);

console.log("---------------------------");

//Task 11: Shopping Cart

let cart1=["mouse","keyboard","laptop"];
let cart2=["mobile","tv","touchpad","remote"];
let cart3=[...cart1,...cart2];
console.log(cart3);

console.log("---------------------------");

// Task 12:  Student Marks

function student(name,...marks){
    let total=0;
    for(let i=0;i<marks.length;i++){
        //total+=marks[i];
        total=total+marks[i];
    }
    let average=total/marks.length;

    console.log(`Student name : ${name}`);
    console.log(`Total marks : ${total}`);
    console.log(`Average : ${average}`);
    
    
}

student("chandra",90,85,88,95,89,90);

console.log("---------------------------");

// Task 13: Product Details

let product={
    name:"Laptop",
    price:65000,
    brand:"Dell",
    stock:20
}
 
let {name,price}=product;
console.log("Name : ", name);
console.log("Price : ",price);

console.log("---------------------------");


// Task 14:  Customer Details

let customer=[201,"chandrasekhar","hyderabad",122345667];

let [id,name1,city]=customer;
console.log("ID : ",id);
console.log("Name : ",name1);
console.log("City : ",city);

console.log("---------------------------");

// Task 15: Add Product

let cart=["mobile","laptop"]
cart.push("Headphone");
console.log(cart);

console.log("---------------------------");

// Task 16: Remove Last Product

cart.pop();
console.log(cart);

console.log("---------------------------");

// Task 17: Replace Employee

let employees = ["Rahul", "Arun", "John", "David"];
employees.splice(2, 1, "chandra");
console.log(employees);

console.log("---------------------------");

// Task 18: Search Products

let products=["mouse","laptop","keyboard","monitor"];
let found=products.includes("laptop");
console.log(found);

console.log("---------------------------");

// Task 19: Employee Ranking
let salaries=[25000,45000,40000,30000,70000];
let sort=salaries.sort();
console.log(sort);

console.log("---------------------------");

// Task 20: Reverse Chat Messages

let messages=["Hi","Hello","How are you?","Good Morning"];
let reverse=messages.reverse();
console.log(reverse);


console.log("---------------------------");


// Bonus Team Challenge



let employeeList = [];


// Add Employee


function addEmployee(empName, empId, empSalary) {

    let newEmployee = {};

    newEmployee.name = empName;
    newEmployee.id = empId;
    newEmployee.salary = empSalary;

    employeeList[employeeList.length] = newEmployee;

    console.log("Employee Added Successfully");

}



// View Employees




function viewEmployees() {

    console.log("Employee List");
    console.log("---------------------");

    for (let i = 0; i < employeeList.length; i++) {
        console.log(employeeList[i]);
    }

}


// Search Employee by ID

function searchEmployee(empId) {

    let isFound = false;

    for (let i = 0; i < employeeList.length; i++) {
        if (employeeList[i].id == empId) {

            console.log("Employee Found");
            console.log(employeeList[i]);

            isFound = true;

        }

    }

    if (isFound == false) {

        console.log("Employee Not Found");

    }

}


// Calculate Salary + Bonus

function calculateSalary(empId, bonusAmount) {

    for (let i = 0; i < employeeList.length; i++) {

        if (employeeList[i].id == empId) {

            let totalSalary = employeeList[i].salary + bonusAmount;

            console.log("Total Salary : " + totalSalary);

        }

    }

}


// Remove Employee


function deleteEmployee(empId) {

    for (let i = 0; i < employeeList.length; i++) {

        if (employeeList[i].id == empId) {

            employeeList.splice(i, 1);

            console.log("Employee Removed Successfully");

        }

    }

}


// Sort Employees by Salary


function sortEmployees() {

    employeeList.sort(function(firstEmployee, secondEmployee) {

        return firstEmployee.salary - secondEmployee.salary;

    });

    console.log(employeeList);

}


// Find Employee by Name

function findEmployee(empName) {

    let isFound = false;

    for (let i = 0; i < employeeList.length; i++) {

        if (employeeList[i].name == empName) {

            console.log(employeeList[i]);

            isFound = true;

        }

    }

    if (isFound == false) {

        console.log("Employee Not Found");

    }

}


// Display Employee Details

function showEmployeeDetails(empId) {

    for (let i = 0; i < employeeList.length; i++) {

        if (employeeList[i].id == empId) {

            let { name, salary } = employeeList[i];

            console.log("Name   : " + name);
            console.log("Salary : " + salary);

        }

    }

}



addEmployee("chandra", 101, 50000);
addEmployee("sekhar", 102, 40000);
addEmployee("reddy", 103, 60000);

viewEmployees();

searchEmployee(102);

calculateSalary(101, 5000);

findEmployee("sekhar");

showEmployeeDetails(103);

sortEmployees();

deleteEmployee(102);

viewEmployees();
