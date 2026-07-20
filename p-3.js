/** Problem -03 ( Medicine Planner ) */
var lastDay = 4;
//write your code here
for (let i = 1; i <= 30; i++) {
   
    if(i>lastDay){
        break
    }
    
    if(i % 3 === 0){
        
         console.log(i,'-','medicine')
    }
    else{
        console.log(i,'-','rest')
    }
   
}