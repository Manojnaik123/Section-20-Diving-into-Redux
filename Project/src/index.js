import React from 'react';
import ReactDOM from 'react-dom/client';
import {Provider} from 'react-redux'; // new line 

import './index.css';
import App from './App';
import store from './store/index'  // new line 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Provider store={store}><App /></Provider>);  // changes wrapped the app with provider and added store prop
