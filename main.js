document.querySelector("#form-valid").addEventListener("submit" , function(event){
    var work =document.querySelector("#works").value
    var result = document.querySelector("#result")
    if(work == ""){
        alert("Enter your works")
        event.preventDefault();
    }else{
        var li =document.createElement("li")
        li.innerHTML=work
        result.append(li)
        document.querySelector("#works").value = ""
        event.preventDefault();
    }
})

document.querySelectorAll(".mouse").forEach(function(color){
    color.onclick = function(event){
        document.querySelector("#demo").style.color=event.target.id
    }
})
