const selectAll = document.getElementById("selectAll");

if(selectAll){

selectAll.addEventListener("change",function(){

const countries=document.querySelectorAll(".country");

countries.forEach(function(c){

c.checked=selectAll.checked;

});

});

}