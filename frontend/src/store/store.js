import { applyMiddleware, createStore } from 'redux';
import thunkMiddleware from 'redux-thunk';
import reducers from './reducers';

const store = applyMiddleware(thunkMiddleware)(createStore)(reducers);

export default store;