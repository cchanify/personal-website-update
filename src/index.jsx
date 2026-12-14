import React from 'react';
import { createRoot } from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.css';
import App from './App';

createRoot(document.getElementById('root')).render(<App />);

// Earlier CRA builds registered a service worker; remove any that are still
// installed so returning visitors load the current site.
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => regs.forEach((r) => r.unregister()));
}
