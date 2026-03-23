function mostrarCuriosidade() {
    const curiosidade = document.getElementById("curiosidade");

    const lista = [
        "Hedy Lamarr ajudou a criar a base do Wi-Fi!",
        "Ela também era considerada uma das atrizes mais bonitas de Hollywood.",
        "Sua invenção só foi reconhecida anos depois.",
        "Ela trabalhou com um compositor na criação da tecnologia."
    ];

    const aleatoria = lista[Math.floor(Math.random() * lista.length)];

    curiosidade.innerText = aleatoria;
}