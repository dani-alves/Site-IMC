document.getElementById('form-imc').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o recarregamento da página

    const peso = parseFloat(document.getElementById('peso').value);
    const alturaCm = parseFloat(document.getElementById('altura').value);

    if (isNaN(peso) || isNaN(alturaCm) || peso <= 0 || alturaCm <= 0) {
        alert('Por favor, insira valores válidos para peso e altura.');
        return;
    }

    // Converte altura para metros
    const alturaM = alturaCm / 100;
    
    // Cálculo do IMC
    const imc = peso / (alturaM * alturaM);
    const imcFormatado = imc.toFixed(2);

    let classificacao = '';

    if (imc < 18.5) {
        classificacao = 'Abaixo do peso';
        document.getElementById('resultado').style.backgroundColor = '#ffae00';
    } else if (imc < 24.9) {
        classificacao = 'Peso normal';
        document.getElementById('resultado').style.backgroundColor = '#00ff3c';
    } else if (imc < 29.9) {
        classificacao = 'Sobrepeso';
        document.getElementById('resultado').style.backgroundColor = '#ffae00';
    } else if (imc < 34.9) {
        classificacao = 'Obesidade Grau I';
        document.getElementById('resultado').style.backgroundColor = '#ff0000';
    } else if (imc < 39.9) {
        classificacao = 'Obesidade Grau II';
        document.getElementById('resultado').style.backgroundColor = '#ff0000';
    } else {
        classificacao = 'Obesidade Grau III';
        document.getElementById('resultado').style.backgroundColor = '#8b0000';
    }

    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = `<h3>Seu IMC é: ${imcFormatado}</h3><p>Classificação: <strong>${classificacao}</strong></p>`;
});