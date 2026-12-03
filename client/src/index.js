import { StyleSheetManager } from 'styled-components';
import App from './App';
import ContexteProvider from './Contexte';
import GlobalStyles from './GlobalStyles';
import ReactDOM from 'react-dom/client';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ContexteProvider>
    <StyleSheetManager>
      <App />
      <GlobalStyles />
    </StyleSheetManager>
  </ContexteProvider>
);