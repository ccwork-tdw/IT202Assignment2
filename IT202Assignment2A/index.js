var str;
var rev = "";
document.getElementById("submit").onclick = function(){
    str = document.getElementById("text").value;
    for(var i = str.length-1; i > -1; i--){
        rev = rev+str.charAt(i);
    }
    document.getElementById("result").textContent = `Reversed String = ${rev}`
    rev = "";
}