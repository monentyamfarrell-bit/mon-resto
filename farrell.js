function farrell(){
    nom=document.getElementById("nom");
    tel=document.getElementById("tel");
    genre=document.getElementById("genre");
email=document.getElementById("email");
    nombre=document.getElementById("nombre");
    description=document.getElementById("description");
    date=document.getElementById("date");
    formule=document.getElementById("formule");
   
    document.write("<h1>");
       if(nom.value==""){
           alert("veuillez renseigner votre nom svp");
       }else
       if(tel.value==""){
        alert("veuillez renseigner votre numero de telephone svp");
    }else
    if(genre.value==""){
        alert("veuillez renseigner votre sexe svp");
    }else
    if(email.value==""){
        alert("veuillez renseigner votre adresse email svp");
    }else
    if(nombre.value==""){
        alert("veuillez renseigner le nombre de commande svp");
    }else
    if(description.value==""){
        alert("veuillez renseigner la description de votre commande svp");
    }else
    if(date.value==""){
        alert("veuillez renseigner la date de commande svp");
    }else 
        if(formule.value==""){
        alert("veuillez renseigner votre formule svp");
    }else
    if(!email.value.includes("@")|| !email.value.includes(".")){
        alert("chers client veuillez saisir une adresse email valide svp!!!");
    }else{
        alert("NOM: "+nom.value+"\nTELEPHONE: "+tel.value+"\nSEXE: "+genre.value+"\nEMAIL: "+email.value+"\nNBRE_COMMANDE: "+nombre.value+"\nVOTRE DESCRIPTION: "+description.value+"\nDATE: "+date.value+"\nFORMULE: "+formule.value+"\n");
        document.write("<style>");
        document.write("body{background-color:aqua;}");
        document.write("</style>");
        document.write("CHERS CLIENT VOTRE COMMANDE A ETE EFFECTUE AVEC SUCCES");
    }
    }