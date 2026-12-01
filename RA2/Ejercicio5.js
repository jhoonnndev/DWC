    var dimension = [7,9]
    console.log(dimension);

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
