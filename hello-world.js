import { LitElement, html } from 'https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js';

export class HelloWorldPlugin extends LitElement {

  static getMetaConfig() {
    return {
      controlName: 'Hello World Plugin',
      version: '1.0',
      fallbackDisableSubmit: false,
      properties: {
        who: {
          type: 'string',
          title: 'Who',
          description: 'Who to greet'
        }
      }
    };
  }

  static properties = {
    who: { type: String }
  };

  constructor() {
    super();
    this.who = 'World';
  }

  render() {
    return html`
      <div>
        <input .value=${this.who} @input=${this._onInput} placeholder="Enter name">
        <p>Hello ${this.who}!</p>
      </div>
    `;
  }

  _onInput(e) {
    this.who = e.target.value;
    this.dispatchEvent(new CustomEvent('ntx-value-change', { 
      bubbles: true, 
      composed: true, 
      detail: this.who 
    }));
  }
}

customElements.define('hello-world-plugin', HelloWorldPlugin);
