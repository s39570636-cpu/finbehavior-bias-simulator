document.addEventListener('DOMContentLoaded', () => {
    Chart.defaults.color = '#9ca3af';
    Chart.defaults.font.family = 'JetBrains Mono';

    const ctx = document.getElementById('trading-chart').getContext('2d');
    
    // Generate initial price data
    let price = 100;
    const labels = Array.from({length: 40}, (_, i) => i);
    const data = labels.map(() => {
        price += (Math.random() - 0.5) * 5;
        return price;
    });

    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'QUANT-X Asset Price',
                data: data,
                borderColor: '#8b5cf6',
                borderWidth: 2,
                tension: 0.1,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: { display: false },
                y: { type: 'linear', min: 70, max: 130 }
            },
            animation: {
                duration: 0
            }
        }
    });

    // Tick Simulation
    let countdown = 5;
    const timerEl = document.getElementById('tick-timer');
    
    setInterval(() => {
        countdown--;
        if(countdown <= 0) {
            countdown = 5;
            
            // Add new data point
            const lastVal = chart.data.datasets[0].data.slice(-1)[0];
            const newVal = lastVal + (Math.random() - 0.45) * 6; // Slight upward bias
            
            chart.data.datasets[0].data.push(newVal);
            chart.data.datasets[0].data.shift();
            chart.update();
            
            // Flash color based on movement
            const color = newVal >= lastVal ? '#10b981' : '#ef4444';
            chart.data.datasets[0].borderColor = color;
        }
        timerEl.textContent = `00:0${countdown}`;
    }, 1000);

    // Button interactions
    document.querySelectorAll('.trade-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const txt = e.target.textContent;
            e.target.textContent = 'EXECUTING...';
            setTimeout(() => {
                e.target.textContent = txt;
                if(e.target.id === 'btn-hold') {
                    // Reward nudge compliance
                    alert("Excellent! You followed the algorithmic nudge and avoided impulsive emotional trading.");
                }
            }, 800);
        });
    });
    
    // Nudge action
    document.querySelector('.nudge-btn').addEventListener('click', (e) => {
        e.target.textContent = 'Limit Automated ✓';
        e.target.style.background = '#10b981';
    });
});
