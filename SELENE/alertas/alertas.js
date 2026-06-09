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

const alertsData = [
    {
        id: 1,
        type: 'critical',
        icon: 'fa-bolt',
        message: 'Flutuação no reator principal',
        detail: 'Variação de tensão detectada no Módulo de Energia - Setor A',
        time: '2 minutos atrás'
    },
    {
        id: 2,
        type: 'critical',
        icon: 'fa-droplet',
        message: 'Reserva de água abaixo do mínimo',
        detail: 'Nível crítico no reservatório sul: 12% da capacidade',
        time: '15 minutos atrás'
    },
    {
        id: 3,
        type: 'warning',
        icon: 'fa-cloud',
        message: 'CO₂ acima do recomendado',
        detail: 'Concentração de 512 PPM no Módulo Habitat',
        time: '1 hora atrás'
    },
    {
        id: 4,
        type: 'warning',
        icon: 'fa-burger',
        message: 'Produção agrícola reduzida',
        detail: 'Queda de 15% na produção do setor C - Possível infestação',
        time: '2 horas atrás'
    },
    {
        id: 5,
        type: 'warning',
        icon: 'fa-microchip',
        message: 'Filtro HEPA saturado',
        detail: 'Eficiência do filtro caiu para 72% - Manutenção necessária',
        time: '3 horas atrás'
    },
    {
        id: 6,
        type: 'info',
        icon: 'fa-solar-panel',
        message: 'Manutenção preventiva',
        detail: 'Troca de filtros programada para hoje às 14h',
        time: '4 horas atrás'
    },
    {
        id: 7,
        type: 'info',
        icon: 'fa-chart-line',
        message: 'Sincronização concluída',
        detail: 'Banco de dados atualizado com dados das últimas 24h',
        time: '6 horas atrás'
    },
    {
        id: 8,
        type: 'info',
        icon: 'fa-check-circle',
        message: 'Teste de sistemas completo',
        detail: 'Todos os sistemas de suporte vitais operacionais',
        time: '8 horas atrás'
    },
    {
        id: 9,
        type: 'info',
        icon: 'fa-satellite',
        message: 'Link com Terra estabelecido',
        detail: 'Comunicação via SAT-142 normalizada',
        time: '12 horas atrás'
    }
];

function renderAlerts(filter = 'critical') {
    const container = document.getElementById('alertsTable');
    const filteredAlerts = alertsData.filter(alert => alert.type === filter);
    
    const totalAlerts = alertsData.length;
    const criticalTotal = alertsData.filter(a => a.type === 'critical').length;
    const warningTotal = alertsData.filter(a => a.type === 'warning').length;
    const infoTotal = alertsData.filter(a => a.type === 'info').length;
    
    document.getElementById('criticalCount').textContent = criticalTotal;
    document.getElementById('warningCount').textContent = warningTotal;
    document.getElementById('infoCount').textContent = infoTotal;
    
    document.getElementById('criticalPercent').textContent = Math.round((criticalTotal / totalAlerts) * 100) + '%';
    document.getElementById('warningPercent').textContent = Math.round((warningTotal / totalAlerts) * 100) + '%';
    document.getElementById('infoPercent').textContent = Math.round((infoTotal / totalAlerts) * 100) + '%';
    
    container.innerHTML = filteredAlerts.map(alert => `
        <div class="alert-row" data-type="${alert.type}">
            <div class="alert-icon">
                <i class="fa-solid ${alert.icon}"></i>
            </div>
            <div class="alert-content">
                <div class="alert-message">${alert.message}</div>
                <div class="alert-detail">${alert.detail}</div>
            </div>
            <div class="alert-time">
                ${alert.time}
                <span class="alert-badge">${alert.type === 'critical' ? 'CRÍTICO' : alert.type === 'warning' ? 'ATENÇÃO' : 'INFO'}</span>
            </div>
        </div>
    `).join('');
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const filter = this.dataset.filter;
        renderAlerts(filter);
    });
});

renderAlerts('critical');