function printNames(){
    document.write("Norik");
    document.write("<br>");
    setTimeout(function (){document.write("Andi")},3000)
    document.write("Sidrit")

}
printNames()
var colors=["blueviolet","orangered","aqua","lime"];

function changeBGColor(){
    document.querySelector('body').style.background= colors [Math.floor(Math.random()*colors.length)]
}

var Name=["lorik","gerti","lisi","mali"];

function changeNames(){
    document.querySelector('p').innerHTML= Name [Math.floor(Math.random()*Name.length)]
}
setInterval(changeBGColor(),1000)
setInterval(changeNames(),1000)