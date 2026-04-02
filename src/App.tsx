import React, { useState } from 'react';
import { ItineraryProvider } from './context/ItineraryContext';
import { Layout } from './components/layout/Layout';
import { ItineraryList } from './components/itinerary/ItineraryList';
import { ItineraryEditor } from './components/editor/ItineraryEditor';

function App() {
  const [selectedItineraryId, setSelectedItineraryId] = useState<string | null>(null);

  return (
    <ItineraryProvider>
      <Layout>
        {selectedItineraryId ? (
          <ItineraryEditor
            itineraryId={selectedItineraryId}
            onBack={() => setSelectedItineraryId(null)}
          />
        ) : (
          <ItineraryList onSelectItinerary={setSelectedItineraryId} />
        )}
      </Layout>
    </ItineraryProvider>
  );
}

export default App;

// Made with Bob
