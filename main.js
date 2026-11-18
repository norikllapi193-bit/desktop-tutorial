var students=['Norik','Sidrit','Andi']

var name_input=document.getElementById("name_input")

var btnAdd=document.getElementById("btnAdd")
var btnShow=document.getElementById("btnShow")

btnAdd.onclick=function(){
    students.push(name_input.value)
}
btnShow.onclick=function(){
    for (var i=0;i<students.length;i++){
        document.write(students[i]+"<br>")
    }
}