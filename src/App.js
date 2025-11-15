
import './App.css';

import React, { Component } from 'react';
import Navbar from './comonents/Navbar';
import News from './comonents/News';

export default class App extends Component {
 
  render() {
    return (
      <div>
       
        <Navbar/>
        <News/>
      </div>
    )
  }
}
