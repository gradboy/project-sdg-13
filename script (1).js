const ctx = document.getElementById('suhuChart').getContext('2d');

// Efek gradien warna hijau di bawah garis
const gradient = ctx.createLinearGradient(0, 0, 0, 300);
gradient.addColorStop(0, 'rgba(22, 163, 74, 0.25)'); 
gradient.addColorStop(1, 'rgba(22, 163, 74, 0.0)');  

new Chart(ctx, {
  type: 'line', 
  data: {
    labels: ['1990', '1995', '2000', '2005', '2010', '2015', '2020', '2023'], 
    datasets: [{
      label: 'Anomali Suhu (°C)',
      data: [0.4, 0.5, 0.45, 0.65, 0.8, 0.95, 1.2, 1.45], 
      borderColor: '#16a34a', 
      borderWidth: 3,
      backgroundColor: gradient, 
      fill: true, 
      tension: 0.3, 
      pointBackgroundColor: '#16a34a',
      pointRadius: 0, 
      pointHoverRadius: 6 
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false, // Membebaskan grafik dari rasio gepeng bawaan
    layout: {
      padding: {
        left: 15,
        right: 15,
        top: 10,
        bottom: 10
      }
    },
    plugins: {
      legend: {
        display: false 
      }
    },
    scales: {
      y: {
        min: 0,
        max: 1.6,
        ticks: {
          stepSize: 0.4,
          color: '#64748b',
          font: {
            size: 13
          }
        },
        grid: {
          color: '#f1f5f9'
        }
      },
      x: {
        ticks: {
          color: '#64748b',
          font: {
            size: 13
          }
        },
        grid: {
          display: false 
        }
      }
    }
  }
});