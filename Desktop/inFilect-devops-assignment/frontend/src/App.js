import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function App() {
  const [metrics, setMetrics] = useState({ cpu_usage: 0, latency_ms: 0, error_rate: 0, request_counter: 0 });
  const [counterHistory, setCounterHistory] = useState([]);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch(process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000/metrics');
        const data = await response.json();
        setMetrics(data);
        setCounterHistory(prev => [...prev.slice(-20), data.request_counter]);
      } catch (error) {
        console.error('Error fetching metrics:', error);
      }
    };

    fetchMetrics();
    const interval = setInterval(fetchMetrics, 10000);
    return () => clearInterval(interval);
  }, []);

  const chartData = {
    labels: counterHistory.map((_, index) => `Poll ${index + 1}`),
    datasets: [{ label: 'Request Counter', data: counterHistory, borderColor: 'rgba(75,192,192,1)', backgroundColor: 'rgba(75,192,192,0.2)' }],
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h1>Monitoring Dashboard</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
        <div style={{ border: '1px solid #ccc', padding: '10px', textAlign: 'center' }}><h3>CPU Usage</h3><p>{metrics.cpu_usage.toFixed(2)}%</p></div>
        <div style={{ border: '1px solid #ccc', padding: '10px', textAlign: 'center' }}><h3>Latency</h3><p>{metrics.latency_ms.toFixed(2)} ms</p></div>
        <div style={{ border: '1px solid #ccc', padding: '10px', textAlign: 'center' }}><h3>Error Rate</h3><p>{metrics.error_rate.toFixed(2)}%</p></div>
        <div style={{ border: '1px solid #ccc', padding: '10px', textAlign: 'center' }}><h3>Requests</h3><p>{metrics.request_counter}</p></div>
      </div>
      <div style={{ marginTop: '20px' }}><Line data={chartData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} /></div>
    </div>
  );
}

export default App;