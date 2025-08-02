import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

function MultiLineChart({ data }) {
  const svgRef = useRef();

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;
    const margin = { top: 20, right: 30, bottom: 30, left: 50 };

    const series = [
      { color: '#3b82f6', values: data.map(d => [d[0], d[1][0]]).filter(d => d[1] !== null) },
      { color: '#10b981', values: data.map(d => [d[0], d[1][1]]).filter(d => d[1] !== null) },
      { color: '#ef4444', values: data.map(d => [d[0], d[1][2]]).filter(d => d[1] !== null) }
    ];

    const x = d3.scaleLinear()
      .domain(d3.extent(data, d => d[0]))
      .range([margin.left, width - margin.right]);

    const y = d3.scaleLinear()
      .domain([
        d3.min(series, s => d3.min(s.values, v => v[1])),
        d3.max(series, s => d3.max(s.values, v => v[1]))
      ]).nice()
      .range([height - margin.bottom, margin.top]);

    const line = d3.line()
      .x(d => x(d[0]))
      .y(d => y(d[1]))
      .defined(d => d[1] !== null);

    svg.append('g')
      .attr('transform', `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x))
      .selectAll('text')
      .style('fill', '#ffffff');

    svg.append('g')
      .attr('transform', `translate(${margin.left},0)`)
      .call(d3.axisLeft(y))
      .selectAll('text')
      .style('fill', '#ffffff');

    series.forEach(s => {
      svg.append('path')
        .datum(s.values)
        .attr('fill', 'none')
        .attr('stroke', s.color)
        .attr('stroke-width', 2)
        .attr('d', line);
    });

    svg.selectAll('.domain, .tick line')
      .attr('stroke', '#9ca3af');
  }, [data]);

  return <svg ref={svgRef} className="w-full h-full"></svg>;
}

export default MultiLineChart;