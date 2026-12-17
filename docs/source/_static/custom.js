/* Popup (lightbox) para ampliar imagens ao clicar — adaptado do template-tutoriais. */
document.addEventListener('DOMContentLoaded', function () {
    // 1. Estrutura do popup (o estilo está em custom.css)
    document.body.insertAdjacentHTML('beforeend', `
        <div id="lightbox-overlay">
            <span id="lightbox-close" title="Fechar (Esc)">&times;</span>
            <img id="lightbox-image" src="" alt="Imagem ampliada">
        </div>
    `);

    const overlay = document.getElementById('lightbox-overlay');
    const lightboxImg = document.getElementById('lightbox-image');
    const closeBtn = document.getElementById('lightbox-close');

    // 2. Todas as imagens da área de conteúdo
    const images = document.querySelectorAll('.rst-content img');

    images.forEach(function (image) {
        image.setAttribute('title', 'Clique para ampliar');
        image.addEventListener('click', function (e) {
            e.preventDefault();
            lightboxImg.src = this.src;
            lightboxImg.alt = this.getAttribute('alt') || 'Imagem ampliada';
            overlay.classList.add('active');
            // Pequeno atraso para a animação de opacidade funcionar
            setTimeout(function () { overlay.classList.add('visible'); }, 10);
            document.body.style.overflow = 'hidden';
        });
    });

    // 3. Fechar
    function closeLightbox() {
        overlay.classList.remove('visible');
        setTimeout(function () {
            overlay.classList.remove('active');
            lightboxImg.src = '';
            document.body.style.overflow = '';
        }, 300);
    }

    closeBtn.addEventListener('click', closeLightbox);
    overlay.addEventListener('click', function (e) {
        if (e.target !== lightboxImg) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('active')) closeLightbox();
    });
});
