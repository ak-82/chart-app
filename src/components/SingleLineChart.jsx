import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

function SingleLineChart({ data }) {
  const svgRef = useRef();

  useEffect(() => {
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;
    const margin = { top: 20, right: 30, bottom: 30, left: 50 };

    const filteredData = data.filter(d => d[1] !== null);

    const x = d3.scaleLinear()
      .domain(d3.extent(filteredData, d => d[0]))
      .range([margin.left, width - margin.right]);

    const y = d3.scaleLinear()
      .domain(d3.extent(filteredData, d => d[1])).nice()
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

    svg.append('path')
      .datum(filteredData)
      .attr('fill', 'none')
      .attr('stroke', '#3b82f6')
      .attr('stroke-width', 2)
      .attr('d', line);

    svg.selectAll('.domain, .tick line')
      .attr('stroke', '#9ca3af');
  }, [data]);

  return <svg ref={svgRef} className="w-full h-full"></svg>;
}

export default SingleLineChart;