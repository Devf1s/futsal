import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App';
import '@/styles/index.css';

const root = ReactDOM.createRoot(
	document.getElementById('app') as HTMLElement
);
root.render(
	<Router>
		<App />
	</Router>
);