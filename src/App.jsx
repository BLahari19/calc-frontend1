import React, { Component } from 'react';
import './App.css';
import { callApi, BASEURL } from './api';

class App extends Component {
  constructor() {
    super();
    this.state = { A: 0, B: 0, RES: {} }; // store JSON object
    this.getResponse = this.getResponse.bind(this);
  }

  // API Call for different operations
  calculate(op) {
    callApi("GET", `${BASEURL}${op}/${this.state.A}/${this.state.B}`, "", this.getResponse);
  }

  // handle backend response
  getResponse(res) {
    this.setState({ RES: res });
  }

  // handle input change
  loadInputChange(event) {
    this.setState({ [event.target.name]: event.target.value });
  }

  render() {
    const { A, B, RES } = this.state;
    return (
      <>
        <header>
          <div className='title'>Simple Calculator</div>
        </header>
        <section>
          <table>
            <tbody>
              <tr>
                <td>Enter the value of A</td>
                <td>
                  <input
                    type='number'
                    id='T1'
                    name='A'
                    value={A}
                    onChange={(event) => this.loadInputChange(event)}
                  />
                </td>
              </tr>
              <tr>
                <td>Enter the value of B</td>
                <td>
                  <input
                    type='number'
                    id='T2'
                    name='B'
                    value={B}
                    onChange={(event) => this.loadInputChange(event)}
                  />
                </td>
              </tr>
              <tr>
                <td>Result</td>
                <td>
                  {RES.error ? (
                    <label id='L1' style={{ color: "red" }}>{RES.error}</label>
                  ) : (
                    <label id='L1'>{RES.result !== undefined ? RES.result : ""}</label>
                  )}
                </td>
              </tr>
              <tr>
                <td></td>
                <td>
                  <button onClick={() => this.calculate("add")}>ADD</button>
                  <button onClick={() => this.calculate("sub")}>SUB</button>
                  <button onClick={() => this.calculate("mul")}>MUL</button>
                  <button onClick={() => this.calculate("div")}>DIV</button>
                  <button onClick={() => this.calculate("mod")}>MOD</button>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
        <footer>Copyright @ 2025. All rights reserved.</footer>
      </>
    );
  }
}

export default App;
