//palendrome confermenr
let inputs = document.getElementById("request");
let sending = document.getElementById("send");
let resulter = document.getElementById("resulter");
let ispala = false
function isapaledrome() {
    ispala = false
    let extractedText = inputs.value;
    extractedText = extractedText.toLowerCase();
    let reversed = "";
    for (let i = extractedText.length - 1; i >= 0; i--){
        reversed += extractedText[i];
    }
    if (extractedText == reversed){
        ispala = true;
    }
    else{
        ispala = false;
    }
    return ispala
}
function palacheck(){
    if (ispala == true){
        resulter.innerHTML = "That word is a Paladrome" 
    }
    else if (ispala == false){
        resulter.innerHTML = "That word isn`t a Paladrome"

    }
}
setInterval(function() {palacheck()}, 500)
sending.addEventListener("mousedown", isapaledrome)