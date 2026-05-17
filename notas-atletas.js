let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas: [8, 10, 10, 7, 9.33]
  },
  {
    nome: "Daiane Jelinsky",
    notas: [7, 10, 9.5, 9.5, 8]
  },
  {
    nome: "Bruno Castro",
    notas: [10, 10, 10, 9, 9.5]
  }
];

function calcularMediaAtletas(objAtletas) {
  for (let i = 0; i < objAtletas.length; i++) {
    const atleta = objAtletas[i];

    // Ordenação para EXIBIÇÃO (igual ao exemplo esperado)
    const notasExibicao = [...atleta.notas].sort();

    // Ordenação NUMÉRICA para cálculo correto da média
    const notasNumericas = [...atleta.notas].sort((a, b) => a - b);

    // Remove menor e maior nota
    const notasComputadas = notasNumericas.slice(1, 4);

    // Soma as 3 notas válidas
    let soma = 0;
    notasComputadas.forEach(nota => {
      soma += nota;
    });

    // Calcula a média
    const mediaValida = soma / notasComputadas.length;

    // Exibe resultado
    console.log(`Atleta: ${atleta.nome}`);
    console.log(`Notas Obtidas: ${notasExibicao.join(",")}`);
    console.log(`Média Válida: ${mediaValida}`);
    console.log("");
  }
}

calcularMediaAtletas(atletas);
