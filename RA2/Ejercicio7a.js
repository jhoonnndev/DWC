    var dimension = [20,20]
    /*
    Ceo un vector para localizar las 4 celdas de las esquinas
    de las tabla
    * */
    /* var blancas = [[0,0],[0,dimension[1]-1],[dimension[0]-1,0],[dimension[1]-1,dimension[0]-1]];
    var blancas = [[0,0],[0,dimension[1]-1],[dimension[0]-1,0],[dimension[1]-1,dimension[0]-1]]; */
    var blancas = [[0,1,2],[1,2,3],[2,3],[0,2,8,9,dimension[1]-1],[dimension[0]-1,0],[dimension[1]-1,dimension[0]-1]];

    console.log(blancas);
    for(z=0;z<blancas.length;z++){
        for(v=0;v<blancas[z].length;v++){
            console.log(blancas[z][v]);
        }
        console.log("--------------");
    }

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
