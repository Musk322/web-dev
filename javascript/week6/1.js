//5. Execution Context

console.log("start");
console.log(one());

function three(){
    return "Hello aspiring developers"
}

function one(){
    console.log(name);
    var name = "radhe radhe";
    three();
    return name;
    console.log(name);
}

console.log("mid");
two()

console.log("end");

one()

function one(){
    console.log(age);
    let age = 25;
    console.log(three());
    console.log(age);

}

console.log(two());

//6. Timer
// run only one time after delay(millisecond)

setTimeout(()=>{
    console.log("Hello developers");

},5000)

setInterval(() => {
    console.log("Hello developers");
}, 3000)

// 7.Event loop: 
// Event loop is a fundamental mechanism that helps  javascript to perform  asynchronous operation while mentaining a synchronous programming languge
 
console.log("start");

setInterval(() => {
    console.log(three())
    
},15000);

console.log("mid");


setTimeout(() => {
    two()
    
},10000);

function one(){
    console.log(name);
    var name = "rahul";
    three();
    return "ram"
}

function three(){
    return "hello developers"
}

setTimeout(()=>{
    one()
},5000)



console.log("end");

function two(){
    console.log(error);
    console.log(three());
    let age = 25;

}

//javascript is a single callstackbecause it has single js engine that's why it is known as single threatened language. 
// callstack: all sync code  come here and start execution line by line. 
// callStack: 
// once callstack become empty only then all async code that is present in callback queue will entering inside callsyack.
// web API: all async code come here and waiting for their turn.
//callback queue
// jb tak call stack empty nhi hoga tab tak asynchronous code run nhi hoga
