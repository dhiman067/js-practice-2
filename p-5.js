/** Problem 05 - ( PH Email Generator )  */
var student= { name: "monu" , roll: 99 ,department: "eee" };
//write your code here
var name = student['name']
var roll = student['roll']
var dept = student['department']

var mail = name+roll+'.'+dept+'@ph.ac.bd'
console.log(mail)