import { LitElement, html } from 'https://cdn.jsdelivr.net/gh/lit/dist@3/core/lit-core.min.js';

class HelloWorldPlugin extends LitElement {
  render() {
    return html`<div>Hello Nintex 🎉</div>`;
  }
}

customElements.define('hello-world-plugin', HelloWorldPlugin);
