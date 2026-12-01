    var dimension = [10,10]
    /*
    Ceo un vector para localizar las 4 celdas de las esquinas
    de las tabla
    * */
    var blancas = [[0,0],[0,dimension[1]-1],[dimension[0]-1,0],[dimension[1]-1,dimension[0]-1]];
    console.log(blancas);

    var filas = parseInt(dimension[0]);
    var columnas = parseInt(dimension[1]);

    document.write("<table border='1'>")
    for(x=0;x<filas;x++){
        document.write("<tr>");
        for(y=0;y<columnas;y++){
        document.write("<td>"+(x+1)+", "+(y+1)+"</td>");
    }
        document.write("</tr>");
    }
    document.write("</table>")
