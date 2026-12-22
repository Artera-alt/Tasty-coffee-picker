import { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { PickerProvider } from './PickerContext';
import Header from './Components/Header';
import Footer from './Components/Footer';
import WizardPage from './Pages/WizardPage';
import ResultsPage from './Pages/ResultsPage';
import ComparePage from './Pages/ComparePage';
import SetPage from './Pages/SetPage';
import SetCheckout from './Pages/SetCheckout';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <PickerProvider>
      <HashRouter>
        <div className="app-shell">
          <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
          <main className="app-body">
            <Routes>
              <Route path="/" element={<WizardPage />} />
              <Route path="/results" element={<ResultsPage searchQuery={searchQuery} />} />
              <Route path="/compare" element={<ComparePage />} />
              <Route path="/set" element={<SetPage />} />
              <Route path="/checkout" element={<SetCheckout />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </PickerProvider>
  );
}