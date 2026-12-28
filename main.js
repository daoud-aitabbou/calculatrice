let btnPlus = document.querySelectorAll('.value');
let del = document.querySelector('.del');

let resultat=document.getElementsByClassName('resultat');
 let x="";
 let regex = /[+\-*/]/;
btnPlus.forEach(function(button) {
    button.addEventListener('click', function(event) {
          value=event.target.textContent 
        if(value == "="){
            x= eval(x);
            resultat[0].value=x;
          
        }else{
            x +=value;  
            resultat[0].value=x;
             }
    
    });

    
});
 del.addEventListener('click', function(event) {  resultat[0].value="";
  x="";
 });