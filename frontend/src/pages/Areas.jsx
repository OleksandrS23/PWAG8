import { connect } from 'react-redux';

function Areas(props) {
    return <>AREAS</>
}

function mapStateToProps(state) {
    return {
        auth: state.auth
    }
}

export default connect(mapStateToProps)(Areas)