import AppLayout from './components/layout/AppLayout';
import HomeDashboard from './views/HomeDashboard';
import TrainingView from './views/TrainingView';
import FuelView from './views/FuelView';
import AnalyticsView from './views/AnalyticsView';
import LibraryView from './views/LibraryView';
import HistoryView from './views/HistoryView';
import PinEntryView from './views/PinEntryView';
import { PinProvider, useSecurity } from './contexts/PinContext';
import type { ViewId } from './types';
import { AnimatePresence } from 'framer-motion';

function renderView(viewId: ViewId) {
  switch (viewId) {
    case 'home':
      return <HomeDashboard />;
    case 'training':
      return <TrainingView />;
    case 'fuel':
      return <FuelView />;
    case 'analytics':
      return <AnalyticsView />;
    case 'library':
      return <LibraryView />;
    case 'history':
      return <HistoryView />;
    default:
      return <HomeDashboard />;
  }
}

function AppContent() {
  const { isUnlocked } = useSecurity();

  return (
    <AnimatePresence mode="wait">
      {!isUnlocked ? (
        <PinEntryView key="pin-entry" />
      ) : (
        <AppLayout key="app-layout">
          {(activeView) => renderView(activeView)}
        </AppLayout>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <PinProvider>
      <AppContent />
    </PinProvider>
  );
}
