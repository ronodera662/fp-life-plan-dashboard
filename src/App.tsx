import { useState } from 'react';
import type { IntegratedData } from './types';
import FileUploadSection from './components/FileUploadSection';
import Dashboard from './components/Dashboard';

function App() {
  const [data, setData] = useState<IntegratedData | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-gray-900">
            FPライフプランシミュレーションシステム
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Financial Planning Life Simulation Dashboard
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!data ? (
          <FileUploadSection onDataLoaded={setData} />
        ) : (
          <Dashboard data={data} onReset={() => setData(null)} />
        )}
      </main>
    </div>
  );
}

export default App;
