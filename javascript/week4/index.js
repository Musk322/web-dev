//step -1 catch the form and apply event to it 

document.querySelector("form").addEventListener("submit",getData);

function getData(e){
    e.preventDefault();
    let taskName = document.querySelector("#task").value;
    let taskPriority = document.querySelector("#priority").value;

    console.log(taskName, taskPriority);

    let taskObj = {
        taskName,
        taskPriority,
    };

    console.log(taskObj);
    displayTable(taskObj);
}

function displayTable(taskObj){

    const row = document.createElement("tr");
    const td1 = document.createElement("td");
    td1.innerText = taskObj.taskName;

    const td2 = document.createElement("td");
    td2.innerText = taskObj.taskPriority;

    const td3 = document.createElement("td");
    td3.innerText = "add";

    row.append(td1,td2,td3);
    document.querySelector("tBody").append(row);

    
}
//JSON is string
//JSON = javascript object notation universal data transmission technology
//json.stringify is form mai js convert karata hai
// data read krne ke liye JSON.parse use hota hai
