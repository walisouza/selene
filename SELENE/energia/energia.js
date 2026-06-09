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

function setupProgressRings() {
    const rings = document.querySelectorAll('.progress-ring');
    rings.forEach(ring => {
        const percent = parseInt(ring.getAttribute('data-percent'));
        const fillCircle = ring.querySelector('.progress-ring-fill');
        const radius = 45;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (percent / 100) * circumference;
        fillCircle.style.strokeDasharray = circumference;
        fillCircle.style.strokeDashoffset = offset;
    });
}

setupProgressRings();

const canvas = document.getElementById('energyHistoryChart');
const ctx = canvas.getContext('2d');

canvas.width = 400;
canvas.height = 150;

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['00', '02', '04', '06', '08', '10', '12', '14', '16', '18', '20', '22', '24'],
        datasets: [{
            data: [45, 42, 38, 35, 40, 55, 78, 85, 82, 75, 68, 60, 55],
            borderColor: '#4DB04D',
            borderWidth: 2,
            pointRadius: 3,
            pointHoverRadius: 6,
            pointBackgroundColor: '#4DB04D',
            pointBorderColor: '#4DB04D',
            pointBorderWidth: 0,
            tension: 0.3,
            fill: false
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: true,
        interaction: {
            mode: 'index',
            intersect: false
        },
        plugins: {
            legend: { display: false },
            tooltip: { 
                enabled: true,
                backgroundColor: 'rgba(0, 0, 0, 0.9)',
                titleColor: '#4DB04D',
                bodyColor: '#ffffff',
                borderColor: '#4DB04D',
                borderWidth: 1,
                padding: 8,
                displayColors: false,
                callbacks: {
                    title: (items) => items[0].label + ':00',
                    label: (context) => context.parsed.y + ' KW'
                }
            }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: {
                    color: '#4DB04D',
                    font: { size: 8 },
                    maxRotation: 0,
                    autoSkip: true,
                    maxTicksLimit: 7
                }
            },
            y: {
                grid: { color: '#1a3a1a', lineWidth: 0.5 },
                ticks: {
                    color: '#4DB04D',
                    font: { size: 8 },
                    stepSize: 20,
                    callback: (value) => value + 'KW'
                },
                min: 20,
                max: 100
            }
        },
        elements: {
            line: {
                borderJoin: 'round'
            }
        }
    }
});