function myFunction(){
    let conta = 0;
    let conte = 0;
    let conti = 0;
    let conto = 0;
    let contu = 0;

    let z = document.getElementById ("frase").value;
    
    const array_text = z.split("");
    let y = array_text.length;

    for(let i=0;i<y;i++){
       switch(array_text[i]) {
        case "a":
        case "A":
            conta++;
        break;    

        
        case "e":
        case "E":
            conte++;
        break;    
            
        case "i": 
        case "I":
            conti++;
        break;
        
        case "o":
        case "O":
            conto++;
        break;
        
        case "u":
        case "U":
            contu++;
        break;       

       }

       
    }
  
     document.getElementById("output1").innerHTML=`${conta}`;
     document.getElementById("output2").innerHTML=`${conte}`;
     document.getElementById("output3").innerHTML=`${conti}`;
     document.getElementById("output4").innerHTML=`${conto}`;
     document.getElementById("output5").innerHTML=`${contu}`;
}