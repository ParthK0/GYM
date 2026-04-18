import AppLayout from './components/layout/AppLayout';
import HomeDashboard from './views/HomeDashboard';
import TrainingView from './views/TrainingView';
import FuelView from './views/FuelView';
import AnalyticsView from './views/AnalyticsView';
import LibraryView from './views/LibraryView';
import HistoryView from './views/HistoryView';
import type { ViewId } from './types';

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

export default function App() {
  return (
    <AppLayout>
      {(activeView) => renderView(activeView)}
    </AppLayout>
  );
}
