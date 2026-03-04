$(document).ready(function () {

    $("#ordenar").click(function () {

        let x = parseInt($("#x").val());
        let y = parseInt($("#y").val());
        let z = parseInt($("#z").val());

        let valores = [
            { nome: "x", valor: x },
            { nome: "y", valor: y },
            { nome: "z", valor: z }
        ];

        valores.sort(function (a, b) {
            return a.valor - b.valor;
        });

        $("#resultado").html(
            "A ordem crescente é:<br>" +
            valores[0].nome + " = " + valores[0].valor + ", " +
            valores[1].nome + " = " + valores[1].valor + ", " +
            valores[2].nome + " = " + valores[2].valor
        );

    });

});