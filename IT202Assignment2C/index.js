var sub;
var tip;
var tot;
document.getElementById("submit").onclick = function(){
    sub = parseInt(document.getElementById("subtotal").value);
    tip = parseInt(document.getElementById("tip").value);
    tip = tip/100;
    tot = sub+(sub*tip);
    document.getElementById("result").textContent = `Your Total Is ${tot}`
}