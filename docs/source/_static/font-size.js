/* Tamanho do texto (A-, A, A+) e botão de impressão.
   Adaptado do template-tutoriais: no MkDocs a barra era HTML colado em cada página;
   aqui ela é inserida automaticamente no topo de todas as páginas. */

let currentFontSize = 16;
try {
    currentFontSize = parseFloat(localStorage.getItem('userFontSize')) || 16;
} catch (e) {}

window.aplicarFonte = function () {
    let styleTag = document.getElementById('dynamic-font-style');
    if (!styleTag) {
        styleTag = document.createElement('style');
        styleTag.id = 'dynamic-font-style';
        document.head.appendChild(styleTag);
    }

    // Escopo no conteúdo: o menu lateral e a barra de ferramentas não mudam de tamanho
    styleTag.innerHTML = `
        .rst-content p:not(.texto-grande-destaque),
        .rst-content li,
        .rst-content td,
        .rst-content th,
        .rst-content dd,
        .rst-content dt {
            font-size: ${currentFontSize}px !important;
            line-height: 1.6 !important;
        }
    `;

    try {
        localStorage.setItem('userFontSize', currentFontSize);
    } catch (e) {}
};

window.aumentarFonte = function () {
    if (currentFontSize < 24) {
        currentFontSize += 2;
        window.aplicarFonte();
    }
};

window.diminuirFonte = function () {
    if (currentFontSize > 12) {
        currentFontSize -= 2;
        window.aplicarFonte();
    }
};

window.resetarFonte = function () {
    currentFontSize = 16;
    window.aplicarFonte();
};

function criarBarraFerramentas() {
    const area = document.querySelector('div[role="main"]') || document.querySelector('.rst-content');
    if (!area || document.getElementById('barra-ferramentas')) return;

    const barra = document.createElement('div');
    barra.id = 'barra-ferramentas';
    barra.innerHTML = `
        <span class="rotulo">Tamanho do texto:</span>
        <button type="button" onclick="diminuirFonte()" title="Diminuir texto">A-</button>
        <button type="button" onclick="resetarFonte()" title="Tamanho normal">A</button>
        <button type="button" onclick="aumentarFonte()" title="Aumentar texto">A+</button>
        <button type="button" class="imprimir" onclick="window.print()">🖨️ Imprimir ou baixar esta página</button>
    `;
    area.insertBefore(barra, area.firstChild);
}

function iniciarFonte() {
    window.aplicarFonte();
    criarBarraFerramentas();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarFonte);
} else {
    iniciarFonte();
}
