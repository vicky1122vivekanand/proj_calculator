function character(value) {
    document.getElementById("display").value += value;
    
}

function remove(){
    document.getElementById("display").value='';
}
function calculateresult(){
    const display=document.getElementById("display");
    
    try{
       display.value=eval(display.value); 
       
    }
    catch(error){
        display.value='error';
        
       }
    
}