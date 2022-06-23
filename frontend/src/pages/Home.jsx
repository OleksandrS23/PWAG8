import { Col, Row } from 'react-bootstrap';
import GraficoBarras from '../components/GraficoBarras';
import '../styles/menu.css';

const bars = [
    {
        dataKey: "uv",
        fill: "#ff0000"
    },
    {
        dataKey: "pv",
        fill: "#00ff00"
    },
    {
        dataKey: "amt",
        fill: "#0000ff"
    }
]

const data = [
    {
        name: 'Page A',
        uv: 4000,
        pv: 2400,
        amt: 2400,
    },
    {
        name: 'Page B',
        uv: 3000,
        pv: 1398,
        amt: 2210,
    },
    {
        name: 'Page C',
        uv: 2000,
        pv: 9800,
        amt: 2290,
    },
    {
        name: 'Page D',
        uv: 2780,
        pv: 3908,
        amt: 2000,
    },
    {
        name: 'Page E',
        uv: 1890,
        pv: 4800,
        amt: 2181,
    },
    {
        name: 'Page F',
        uv: 2390,
        pv: 3800,
        amt: 2500,
    },
    {
        name: 'Page G',
        uv: 3490,
        pv: 4300,
        amt: 2100,
    },
];

function Home() {
    return <Row style={{ width: "100%", height: "100%", margin: 0 }}>
        <Row>
            <Col lg={4}>
                <GraficoBarras dataKey="name" data={data} bars={bars} />
            </Col>
            <Col lg={4}>
                <GraficoBarras dataKey="name" data={data} bars={bars} />
            </Col>
        </Row>
        <Row>
            <Col lg={4}>
                <GraficoBarras dataKey="name" data={data} bars={bars} />
            </Col>
        </Row>
    </Row>
}

export default Home;