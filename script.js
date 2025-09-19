


function tekshir(){
    var temp=Number(document.getElementById("temp").value);
    var rain=document.getElementById("rain").value;
    var gym=document.getElementById("gym").value;
    var natija=document.getElementById("natija");
    
    
    if (temp>=5&&temp<=31&&rain==="yoq"){
        natija.textContent="ALBATTA";
        natija.className="yes";
    }else if( rain==="ha"&&gym==="ha"&&temp>=5){
        natija.textContent="albatta";
        natija.className="yes"
    }else{
        natija.textContent = "Yo‘q";
        natija.className = "no";
    }
}