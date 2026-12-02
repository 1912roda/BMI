




const reactButton=document.getElementById("berechnen");



reactButton.addEventListener("click",function(Event){

    Event.preventDefault()

    const gewicht=Number(document.getElementById("gewicht").value);
    const höhe=Number(document.getElementById("höhe").value);
    const hoheInMeter=höhe/100;


    const bmi=gewicht/(hoheInMeter*hoheInMeter);

    const ergebnis=document.getElementById("ergebnis")

   

    

   

    const kategorie=document.getElementById("kategorie");

    /*
BMI-Kategorien für Erwachsene
• Untergewicht: Unter 18,5
• Normalgewicht: 18,5 bis 24,9
• Übergewicht (Präadipositas): 25,0 bis 29,9
• Adipositas Grad I (misch/leicht): 30,0 bis 34,9
• Adipositas Grad II (stark): 35,0 bis 39,9
• Adipositas Grad III (extrem): Ab 40,0

    */

if(gewicht<=0||höhe<=0){
    kategorie.textContent="Bitte tragen Sie einen gültigen Wert ein"
ergebnis.textContent="BMI";
return;
}
ergebnis.textContent=`BMI:${bmi.toFixed(2)}`;
if(bmi>=40){
    kategorie.textContent="Adipositas Grad III"
}
else if(bmi>=35){
    kategorie.textContent="Adipositas Grad II"

}

    
else if(bmi>=30){
    kategorie.textContent="Adipositas Grad I"

}

else if(bmi>=25){
    kategorie.textContent="Übergewicht (Präadipositas)"

} 
else if(bmi>=18.5){

    kategorie.textContent="Normalgewicht"
    

}

else{
    
    kategorie.textContent="Untergewicht"
}



});



