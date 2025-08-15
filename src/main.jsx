import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { HeroUIProvider } from '@heroui/react';
import ContextProvider from './Context/Context.jsx';
import APPContextProvider from './Context/APPContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HeroUIProvider>
      <APPContextProvider>
        <ContextProvider>
          <App />
        </ContextProvider>
      </APPContextProvider>
    </HeroUIProvider>
  </StrictMode>
);
