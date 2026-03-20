// TODO: Implemente a função avaliarCandidato() aqui
// Dicas:
// 1. Pegue os valores dos inputs usando getElementById() e .value
// 2. Converta os valores para número usando Number()
// 3. Declare variáveis para armazenar os valores
// 4. Use if/else para verificar os critérios
// 5. Atualize o parágrafo com id="resultado" usando innerHTML
// 6. Adicione a classe apropriada (.apto ou .inapto) usando classList.add()

function avaliarCandidato() {
    // 1. Pegando os valores dos inputs
    var idade = Number(document.getElementById("idade").value);
    var horasVoo = Number(document.getElementById("horasVoo").value);
    var notaPsicologica = Number(document.getElementById("notaPsicologica").value);

    // 2. Selecionando o parágrafo de resultado
    var resultado = document.getElementById("resultado");

    // 3. Limpando classes anteriores
    resultado.classList.remove("apto", "inapto");

    // 4. Verificando os critérios na ordem correta (a primeira falha é reportada)
    if (idade < 25 || idade > 45) {
        resultado.innerHTML = "Reprovado: Idade inadequada. A idade deve estar entre 25 e 45 anos.";
        resultado.classList.add("inapto");
    } else if (horasVoo < 1000) {
        resultado.innerHTML = "Reprovado: Horas de voo insuficientes. O candidato deve ter no mínimo 1.000 horas de voo.";
        resultado.classList.add("inapto");
    } else if (notaPsicologica < 8) {
        resultado.innerHTML = "Reprovado: Nota psicológica abaixo do exigido. A nota deve ser maior ou igual a 8.";
        resultado.classList.add("inapto");
    } else {
        resultado.innerHTML = "Aprovado: Candidato Apto para a Missão Marte 2030!";
        resultado.classList.add("apto");
    }
}
