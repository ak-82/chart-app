import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ChartContainer from './components/ChartContainer';

function App() {
  const [charts, setCharts] = useState([]);

  useEffect(() => {
    axios
      .get('https://gist.githubusercontent.com/neysidev/15a03751c9732a5a13b4ff1e1a3afe8d/raw')
      .then(res => setCharts(res.data))
      .catch(() => setCharts([]))
  }, [])

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">Chart Dashboard</h1>
        <div className="flex flex-col gap-6">
          {charts.map((chart, index) => (
            <ChartContainer key={index} chartData={chart} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;