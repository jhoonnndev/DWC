    var dimension = [3,3]
    var filas = parseInt(dimension[0]);
    var columnas = parseInt(dimension[1]);
    var negras =[[0,0],[0,2],[1,1],[2,0],[2,2]]
    var circulo = "<img src='img/O.png'";
    var equis = "<img src='img/X.png'";

    var ficha = [[,,],[,,],[,,],[,,],[,,],[,,]];
    var contadorfichas = 0;

    for (x=0;x<ficha.length;x++){
        aleatorioX = Math.round(Math.random()*(dimension[0]-2));
        for (y=0;y<dimension[1];y++){
            ficha[x][y] = Math.round(Math.random()*(dimension[1]-1));
        }

        if (contadorfichas<3){
            ficha[x][2] = "X";
            contadorfichas++;
        }
        else{
            ficha[x][2] = "0";

        }
    }

    console.log(ficha);

    document.write("<table border='1'>")
    for(x=0;x<filas;x++){
        document.write("<tr>");
        for(y=0;y<columnas;y++){
            var colorFondo = "blanco";
            for (z=0;z<negras.length;z++){
                if(x==negras[z][0] && y==negras[z][1]){
                   colorFondo = "negro";
                }
            }
            document.write("<td class="+colorFondo+">"+equis+"</td>");
    }
        document.write("</tr>");
    }
    document.write("</table>")




    //console.log(aleatorioX+", "+aleatorioY);