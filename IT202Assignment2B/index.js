var n;
var result = true;
document.getElementById("submit").onclick = function(){
    n = document.getElementById("text").value;
    if(n.length % 2 == 1){
        hf = n.length/2;
        n = n.slice(0,hf)+n.slice(hf+1,n.length); 
        console.log(n);
    }
    for(var i = 0; i < n.length/2; i++){
        if(n.charAt(i) == n.charAt(n.length-1-i)){
            continue;
        }
        else{
            result = false;
            break;
        }
    }
    if(result){
        document.getElementById("result").textContent = "Your Number Is A Palindrome"
    }
    else{
        document.getElementById("result").textContent = "Your Number Is Not A Palindrome"
    }
    result = true;
}