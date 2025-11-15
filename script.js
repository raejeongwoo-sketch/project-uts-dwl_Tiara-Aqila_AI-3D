const ctx = document.getElementById('studentChart').getContext('2d');

new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Class A', 'Class B', 'Class C', 'Class D', 'Class E'],
    datasets: [{
      label: 'Persentase Mahasiswa',
      data: [30, 20, 45, 15, 60],
      backgroundColor: '#0c5db5'
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value) {
            return value + '%';
          }
        }
      }
    },
    plugins: {
      legend: {
        display: false
      }
    }
  }
});