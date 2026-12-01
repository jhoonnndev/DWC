    var dimension = [10,10]
    /*
    Ceo un vector para localizar las 4 celdas de las esquinas
    de las tabla
    * */
    /* var blancas = [[0,0],[0,dimension[1]-1],[dimension[0]-1,0],[dimension[1]-1,dimension[0]-1]];
    var blancas = [[0,0],[0,dimension[1]-1],[dimension[0]-1,0],[dimension[1]-1,dimension[0]-1]]; */
    var blancas = [[0,0],[0,dimension[1]-1],[dimension[0]-1,0],[dimension[1]-1,dimension[0]-1]];
    var filas = parseInt(dimension[0]);
    var columnas = parseInt(dimension[1]);


    document.write("<table border='1'>")
    for(x=0;x<filas;x++){
        document.write("<tr>");
        for(y=0;y<columnas;y++){
            var colorCelda=false;
            for(z=0;z<blancas.length;z++) {
                if(blancas[z][0]==x && blancas[z][1]==y){
                    colorCelda=true;
                }
            }
            if(colorCelda){
                document.write("<td class='invertida'>" + (x + 1) + ", " + (y + 1) + "</td>");
            }
            else{
                document.write("<td class='normal'>" + (x + 1) + ", " + (y + 1) + "</td>");
            }

    }
        document.write("</tr>");
    }
    document.write("</table>")
