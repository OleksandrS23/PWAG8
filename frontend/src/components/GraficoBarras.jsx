import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import PropTypes from 'prop-types'

const colors = [
    "#d45087",
    "#003f5c",
    "#ffa600",
    "#2f4b7c",
    "#ff7c43",
    "#665191",
    "#f95d6a",
    "#a05195",
]

function GraficoBarras({ data, bars, dataKey, multiYAxis, area }) {

    const GraphType = area ? AreaChart : BarChart;
    const GraphPartType = area ? Area : Bar;


    return <ResponsiveContainer width="100%" height="100%">
        <GraphType
            width={500}
            height={300}
            data={data}
            margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
            }}
        >
            <CartesianGrid strokeDasharray="1 3" />
            <XAxis dataKey={dataKey} />
            <Tooltip />
            <Legend />
            {
                bars.map((v, i) => <GraphPartType yAxisId={multiYAxis ? v.dataKey : null} dataKey={v.dataKey} fill={v.fill || colors[i]} />)
            }
            {
                multiYAxis
                    ? bars.map((v, i) => <YAxis orientation={i % 2 === 0 ? "left" : "right"} yAxisId={v.dataKey} fill={v.fill || colors[i]} />)
                    : <YAxis yAxisId={null} />
            }
        </GraphType>
    </ResponsiveContainer>
}

GraficoBarras.propTypes = {
    bars: PropTypes.array,
    dataKey: PropTypes.string,
    data: PropTypes.array,
    multiYAxis: PropTypes.bool = false,
    area: PropTypes.bool = false
}

export default GraficoBarras;