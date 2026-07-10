const paginas = [

    {
        titulo:"Querida Maythé ❤️",
        texto:
        "Me puse a pensar qué podía escribir que fuera realmente memorable para ti... y entendí algo: nuestra historia nunca estuvo hecha de un solo momento, sino de todos esos pequeños instantes que poco a poco nos llevaron hasta aquí.",
        imagen:"imagenes/foto1.jpeg"
    },


    {
        titulo:"Nuestro comienzo",
        texto:
        "Nos conocimos en la universidad, entre clases, problemas de Física y días que parecían normales. Nunca imaginé que aquella persona que compartía conmigo un aula terminaría convirtiéndose en alguien tan importante en mi vida.",
        imagen:"imagenes/foto12.jpeg"
    },


    {
        titulo:"Tu sonrisa",
        texto:
        "No recuerdo exactamente cuál fue la primera conversación que tuvimos, pero sí recuerdo algo que nunca olvidé: tu sonrisa. Ese momento en el que te miré y sentí que había algo especial en ti.",
        imagen:"imagenes/foto3.jpeg"
    },


    {
        titulo:"Nuestro bello click",
        texto:
        "Con el tiempo entendí que ese pequeño instante fue nuestro propio click. Sin darme cuenta, empecé a querer conocer más de ti, compartir más momentos contigo y estar cerca de ti.",
        imagen:"imagenes/foto4.jpeg"
    },


    {
        titulo:"La gasolinera",
        texto:
        "Nunca imaginé que una gasolinera de la ESPOCH sería el lugar donde nuestra historia cambiaría. Ese día reuní todo el valor que tenía para decirte lo que sentía, aunque no salió como esperaba.",
        imagen:"imagenes/foto5.jpeg"
    },


    {
        titulo:"Las rosas",
        texto:
        "Pero nuestra historia todavía tenía algo más escrito. Con todos los nervios del mundo fui por unas rosas, llegué hasta ti y te pregunté si querías ser mi novia. Ese momento siempre vivirá en mi corazón.",
        imagen:"imagenes/foto6.jpeg"
    },


    {
        titulo:"Nuestros pequeños momentos",
        texto:
        "Después llegaron esos momentos que parecen simples, pero que terminan siendo los más importantes: salir a comer, conversar, reírnos y disfrutar de estar juntos.",
        imagen:"imagenes/foto7.jpeg"
    },


    {
        titulo:"Jim y Pam ❤️",
        texto:
        "Uno de mis recuerdos favoritos fue aquel Halloween en el que fuimos Jim y Pam. Tal vez para otros era solo un disfraz, pero para mí fue otro momento donde confirmé lo bonito que era compartir mi vida contigo.",
        imagen:"imagenes/foto11.jpeg"
    },


    {
        titulo:"Tebi",
        texto:
        "También recuerdo cuando fui a tu casa y pude compartir con Tebi. Ver esa parte de tu mundo y sentirme cerca de las personas importantes para ti fue algo que guardo con mucho cariño.",
        imagen:"imagenes/foto9.png"
    },


    {
        titulo:"Momentos especiales",
        texto:
        "Nunca olvidaré los momentos en los que preparé cosas para verte feliz. Tus cumpleaños, las sorpresas, las flores y esa emoción de verte sonreír hicieron que todo valiera la pena.",
        imagen:"imagenes/foto10.jpeg"
    },


    {
        titulo:"Lo que aprendimos",
        texto:
        "Nuestra historia tampoco estuvo llena solamente de días fáciles. Hubo momentos donde nos costó entendernos, donde las cosas dolieron y donde sentimos que algo no estaba bien.",
        imagen:"imagenes/foto8.jpeg"
    },


    {
        titulo:"Volver a elegirnos",
        texto:
        "Pero lo más bonito fue entender que todavía queríamos estar juntos. Volver a encontrarnos fue como recordar por qué empezamos. No fue comenzar desde cero, fue continuar una historia que todavía queríamos escribir.",
        imagen:"imagenes/foto2.jpeg"
    },


    {
        titulo:"Nuestro futuro",
        texto:
        "Sé que todavía nos quedan muchas cosas por vivir. Habrá nuevos retos, nuevos sueños y nuevos momentos, pero quiero seguir estando a tu lado mientras escribimos cada página.",
        imagen:"imagenes/foto13.jpeg"
    },


    {
        titulo:"Con amor...",
        texto:
        "Hay algo de lo que estoy seguro:\n\nTe amaré ahora y para siempre, Maythé ❤️.\n\nGracias por cada sonrisa, cada recuerdo y cada momento que hemos compartido.\n\nCon amor,\nAlexander ❤️",
        imagen:"imagenes/foto14.jpeg"
    },


    {
        titulo:"",
        texto:
        "Y esta historia no termina aquí...\n\nTodavía quedan muchas páginas por escribir juntos. ❤️",
        imagen:"imagenes/foto15.jpeg"
    }

];



let paginaActual = 0;


const musica = document.getElementById("musica");



function abrirLibro(){

    document.getElementById("portada").style.display="none";

    document.getElementById("libro").style.display="block";


    musica.volume = 0.35;

    musica.currentTime = 12;

    musica.play();


    mostrarPagina();

}




function mostrarPagina(){

    let pagina = paginas[paginaActual];


    let hoja = document.querySelector(".pagina");


    hoja.classList.remove("animar");

    void hoja.offsetWidth;

    hoja.classList.add("animar");



    document.getElementById("titulo").innerHTML = pagina.titulo;


    document.getElementById("texto").innerHTML =
    pagina.texto.replace(/\n/g,"<br>");



    let foto = document.getElementById("foto");


    foto.style.opacity = 0;


    setTimeout(()=>{

        foto.src = pagina.imagen;

        foto.style.opacity = 1;

    },200);


}




function siguiente(){

    if(paginaActual < paginas.length-1){

        paginaActual++;

        mostrarPagina();

    }

    else{

        document.getElementById("libro").style.display="none";

        document.getElementById("cerrado").style.display="block";

    }

}




function anterior(){

    if(paginaActual > 0){

        paginaActual--;

        mostrarPagina();

    }

}




function volverLeer(){

    paginaActual = 0;


    document.getElementById("cerrado").style.display="none";


    document.getElementById("libro").style.display="block";


    musica.currentTime = 12;

    musica.play();


    mostrarPagina();

}