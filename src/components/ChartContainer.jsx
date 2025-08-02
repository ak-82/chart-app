import React from 'react';
import SingleLineChart from './SingleLineChart';
import MultiLineChart from './MultiLineChart';

function ChartContainer({ chartData }) {
  const isMultiSeries = Array.isArray(chartData.data[0][1]);

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-semibold mb-4 text-center">{chartData.title}</h2>
      <div className="w-full md:h-[600px] sm:h-[150px]">
        {isMultiSeries ? (
          <MultiLineChart data={chartData.data} />
        ) : (
          <SingleLineChart data={chartData.data} />
        )}
      </div>
    </div>
  );
}

export default ChartContainer;