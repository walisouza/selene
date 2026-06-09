function updateTime() {
    const now = new Date();
    document.getElementById('currentTime').textContent = now.toLocaleTimeString('pt-BR');
}
updateTime();
setInterval(updateTime, 1000);

function positionFlashes() {
    document.querySelectorAll('.nav-vertical-item').forEach(item => {
        const rect = item.getBoundingClientRect();
        const styleId = `style-faixa-${item.dataset.index}`;
        let styleTag = document.getElementById(styleId);
        if (!styleTag) {
            styleTag = document.createElement('style');
            styleTag.id = styleId;
            document.head.appendChild(styleTag);
        }
        styleTag.textContent = `.nav-vertical-item[data-index="${item.dataset.index}"]::before { top: ${rect.top}px; }`;
    });
}
positionFlashes();
window.addEventListener('scroll', positionFlashes);
window.addEventListener('resize', positionFlashes);

const satellites = {
    sat142: {
        name: 'SAT-142', status: 'ATIVO', orbit: 'Geoestacionária', altitude: '35.786 km', latency: '2.4 s', signal: 92,
        pktsSent: '1.247', pktsRecv: '1.198', error: '3.9%', uplink: '12.4', downlink: '18.7'
    },
    sat143: {
        name: 'SAT-143', status: 'ATIVO', orbit: 'Baixa (LEO)', altitude: '550 km', latency: '0.8 s', signal: 96,
        pktsSent: '2.891', pktsRecv: '2.845', error: '1.6%', uplink: '25.8', downlink: '32.4'
    },
    sat144: {
        name: 'SAT-144', status: 'ATIVO', orbit: 'Geoestacionária', altitude: '35.786 km', latency: '2.5 s', signal: 88,
        pktsSent: '987', pktsRecv: '912', error: '7.6%', uplink: '8.2', downlink: '11.5'
    },
    sat145: {
        name: 'SAT-145', status: 'MANUTENÇÃO', orbit: 'Baixa (LEO)', altitude: '520 km', latency: '—', signal: 0,
        pktsSent: '0', pktsRecv: '0', error: '0%', uplink: '0', downlink: '0'
    }
};

const comms = [
    { from: 'BASE SELENE', to: 'SAT-142', time: '08:32:15', ok: true },
    { from: 'SAT-143', to: 'BASE SELENE', time: '07:45:22', ok: true },
    { from: 'BASE SELENE', to: 'SAT-144', time: '06:18:07', ok: true },
    { from: 'SAT-142', to: 'HOUSTON', time: '05:30:44', ok: true },
    { from: 'BASE SELENE', to: 'SAT-145', time: '04:12:33', ok: false }
];

function renderComms() {
    const html = comms.map(c => `
        <tr>
            <td>${c.from}</span>
            <td>${c.to}</span>
            <td>${c.time}</span>
            <td class="status-green">${c.ok ? 'SUCESSO' : 'FALHA'}</span>
        </tr>
    `).join('');
    document.getElementById('commsTable').innerHTML = html;
}

function updateSatellite(satId) {
    const s = satellites[satId];
    if (!s) return;
    document.getElementById('satName').innerText = s.name;
    document.getElementById('satStatus').innerText = s.status;
    document.getElementById('satOrbit').innerText = s.orbit;
    document.getElementById('satAltitude').innerText = s.altitude;
    document.getElementById('satLatency').innerText = s.latency;
    document.getElementById('satSignal').innerText = s.signal + '%';
    document.getElementById('satSignalFill').style.width = s.signal + '%';
    document.getElementById('pktsSent').innerText = s.pktsSent;
    document.getElementById('pktsRecv').innerText = s.pktsRecv;
    document.getElementById('errorRate').innerText = s.error;
    document.getElementById('uplink').innerText = s.uplink + ' Mbps';
    document.getElementById('downlink').innerText = s.downlink + ' Mbps';
}

document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        updateSatellite(this.dataset.sat);
    });
});

renderComms();