//Store employees in an object
let employee = {
        id: 1,
        name: "Abi",
        department: "HR",
        salary: 40000,
        address: "chennai"
    };

//Object Destructuring
function showemployeecards({id, name, department, salary, address}){
    console.log("Name : " +name+ " Department : " +department)
};
showemployeecards(employee)

// Spread Operator
let newemployee = {
    id: 2,
    name: "Banu",
    department: "Marketing",
    salary: 45000,
};

let updatedemployees = {...newemployee, employee};
console.log("Updated Employees:", updatedemployees);

//Rest Parameter
function CalculateTotalSalary(...salaries){
    let total = salaries.reduce((sum, sal) => sum + sal, 0);
    console.log("Total salaries : " ,total);
}
CalculateTotalSalary(employee.salary, newemployee.salary);

// template literals
function showemployeedetails({id, name, department, salary, address}){
    console.log(`Employee id : ${id}, Name : ${name}, Department : ${department}, Salary : ${salary}, Address : ${address}`)
}
showemployeedetails(employee);
showemployeedetails(newemployee);

// 6. Optional Chaining
console.log("Banu's address : " ,newemployee?.address , "No address given");
