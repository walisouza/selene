// Horário atual
function updateTime() {
    const now = new Date();
    document.getElementById('currentTime').textContent = now.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}
updateTime();
setInterval(updateTime, 1000);

// Posiciona as faixas verdes dos ícones de navegação
function positionFlashes() {
    const items = document.querySelectorAll('.nav-vertical-item');
    items.forEach(item => {
        const rect = item.getBoundingClientRect();
        const topPosition = rect.top;
        
        const styleId = `style-faixa-${item.dataset.index}`;
        let styleTag = document.getElementById(styleId);
        
        if (!styleTag) {
            styleTag = document.createElement('style');
            styleTag.id = styleId;
            document.head.appendChild(styleTag);
        }
        
        styleTag.textContent = `
            .nav-vertical-item[data-index="${item.dataset.index}"]::before {
                top: ${topPosition}px;
            }
        `;
    });
}

positionFlashes();
window.addEventListener('scroll', positionFlashes);
window.addEventListener('resize', positionFlashes);

// Navegação entre páginas
const pages = {
    index: '../index.html',
    energia: '../energia/energia.html',
    agua: '../agua/agua.html',
    atmosfera: '../atmosfera/atmosfera.html',
    alimentos: '../alimentos/alimentos.html',
    alertas: '../alertas/alertas.html',
    satelite: '../satelite/satelite.html'
};

// Adiciona evento de clique nos itens de navegação
document.querySelectorAll('.nav-vertical-item').forEach(item => {
    item.addEventListener('click', function(e) {
        const page = this.dataset.page;
        if (page && pages[page]) {
            window.location.href = pages[page];
        }
    });
});