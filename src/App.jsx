import { useRef, useState } from 'react';
import DemoBar from './components/DemoBar.jsx';
import ConfirmationScreen from './screens/ConfirmationScreen.jsx';
import DetailsScreen from './screens/DetailsScreen.jsx';
import IncidentScreen from './screens/IncidentScreen.jsx';
import LocationScreen from './screens/LocationScreen.jsx';

const EMPTY_REPORT = {
  incidentType: null,
  coords: null,
  landmarks: '',
  injured: null,
  description: '',
};

// Problémový scenár sa dá zapnúť aj adresou: ?gps=fail
function readGpsFailureFlag() {
  return new URLSearchParams(window.location.search).get('gps') === 'fail';
}

export default function App() {
  const [screen, setScreen] = useState('incident');
  const [report, setReport] = useState(EMPTY_REPORT);
  const [simulateGpsFailure, setSimulateGpsFailure] = useState(readGpsFailureFlag);
  // Pri prvom načítaní fokus nepresúvame, až po prechode medzi obrazovkami.
  const hasNavigated = useRef(false);

  const goTo = (nextScreen, patch = {}) => {
    hasNavigated.current = true;
    setReport((current) => ({ ...current, ...patch }));
    setScreen(nextScreen);
    window.scrollTo(0, 0);
  };

  const startNewReport = () => {
    hasNavigated.current = true;
    setReport(EMPTY_REPORT);
    setScreen('incident');
    window.scrollTo(0, 0);
  };

  const focusHeading = hasNavigated.current;

  return (
    <div className="app-shell">
      {screen === 'incident' && (
        <IncidentScreen
          selectedType={report.incidentType}
          focusHeading={focusHeading}
          onSelect={(incidentType) => goTo('location', { incidentType })}
        />
      )}

      {screen === 'location' && (
        <LocationScreen
          initialLandmarks={report.landmarks}
          simulateGpsFailure={simulateGpsFailure}
          focusHeading={focusHeading}
          onBack={(location) => goTo('incident', location)}
          onContinue={(location) => goTo('details', location)}
        />
      )}

      {screen === 'details' && (
        <DetailsScreen
          initialInjured={report.injured}
          initialDescription={report.description}
          focusHeading={focusHeading}
          onBack={(details) => goTo('location', details)}
          onSubmit={(details) => goTo('confirmation', details)}
        />
      )}

      {screen === 'confirmation' && (
        <ConfirmationScreen focusHeading={focusHeading} onNewReport={startNewReport} />
      )}

      {screen !== 'confirmation' && (
        <DemoBar simulateGpsFailure={simulateGpsFailure} onChange={setSimulateGpsFailure} />
      )}
    </div>
  );
}
