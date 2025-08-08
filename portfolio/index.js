function mover(){
    document.getElementById("m").style.color="red";
}function MO() {
    document.getElementById("m").style.color="";
}

let n_window=""
function Open_Window(){
    n_window=window.open("p.png","_blank");
}


function Close_Window(){
    if(n_window){
        n_window = n_window.close()
    }else{
        alert("No window is open to close");
    }
}

function Check_Window(){
    if(!n_window){
        alert("No window is open to check");
    }else{
        if(n_window){
            alert("Window is open");
        }
    }
}



function building(){
    document.getElementById("a").innerHTML="🏢🏢";
}
setTimeout(function plane(){
    document.getElementById("a1").innerHTML="🛫";
},1500)
building()