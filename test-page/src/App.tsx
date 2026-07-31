import { useState, lazy, Suspense } from 'react';

const Schedule = lazy(() => import('./Schedule').then(m => ({ default: m.Schedule })));
const Standings = lazy(() => import('./Standings').then(m => ({ default: m.Standings })));

export function App() {

  const [activeTab, setActiveTab] = useState<'schedule' | 'standings'>('schedule');

  const renderContent = () => {
    if (activeTab === 'schedule') {
      return <Schedule />;
    } else {
      return <Standings />;
    }
  }

  return (
    <div>
      <div>
        <button onClick={() => setActiveTab('schedule')}>Schedule</button>
        <button onClick={() => setActiveTab('standings')}>Standings</button>
      </div>

      <Suspense fallback={<div>Loading component...</div>}>
        {renderContent()}
      </Suspense>
    </div>
  );
}

export default App;