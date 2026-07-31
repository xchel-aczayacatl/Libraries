import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

import { HockeyUIProvider } from '@tts/common-widgets-ui';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <HockeyUIProvider>
      <App />
    </HockeyUIProvider>
  </React.StrictMode>
);
