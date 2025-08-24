var randomno1=Math.floor(Math.random()*3+1);
var randompic="pic"+randomno1+".jpg";
var image1=document.querySelectorAll("img")[0];
image1.setAttribute("src",randompic);
var random2=Math.floor(Math.random()*3+1);
var randompic2="pic"+random2+".jpg";
var image2=document.querySelectorAll("img")[1];
image2.setAttribute("src",randompic2);
if(randompic===randompic2){
    document.querySelector("h1").innerHTML="DRAW";
}
