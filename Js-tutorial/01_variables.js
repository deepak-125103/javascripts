/*
Perfer not to use var
because of issue in blok scope and functional scope
 */

const account_id=12345 // value never change
let name='deepak'
var age=26

//account_id=234455 // not alowed

console.log(account_id)
console.log(name)
console.log(age)

account_Email='deepak24@gmail.com';
account_password=2424242;

console.table([account_id,account_Email,account_password])