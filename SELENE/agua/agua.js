function updateTime() {
    const now = new Date();
    document.getElementById('currentTime').textContent =
        now.toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
}

updateTime();
setInterval(updateTime, 1000);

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