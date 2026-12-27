import { render } from 'preact';
import './styles/app.css';
import './styles/shell.css';
import './styles/polish.css';
import { App } from './app/App';

render(<App />, document.getElementById('app')!);
