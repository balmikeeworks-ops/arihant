import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
export { BUSINESS, FAQS } from './config';

export const render = () => renderToString(<StrictMode><App /></StrictMode>);
