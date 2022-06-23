import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import PropTypes from 'prop-types'

function GraficoBarras({ data, bars, dataKey }) {
    return <ResponsiveContainer width="100%" height="100%">
        <BarChart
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
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={dataKey} />
            <YAxis />
            <Tooltip />
            <Legend />
            {
                bars.map(v => <Bar dataKey={v.dataKey} fill={v.fill} />)
            }
        </BarChart>
    </ResponsiveContainer>
}

GraficoBarras.propTypes = {
    bars: PropTypes.array,
    dataKey: PropTypes.string,
    data: PropTypes.array
}

export default GraficoBarras;