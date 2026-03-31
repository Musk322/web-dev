let obj = {a:1}

console.log(obj,typeof obj);

let jsondata = JSON.stringify(obj);

console.log(jsondata,typeof jsondata);
let jsagain = JSON.parse(jsondata);

console.log(jsagain, typeof jsagain);