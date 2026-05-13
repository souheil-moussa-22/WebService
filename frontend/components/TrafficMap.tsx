import React from 'react';

export interface TrafficMapProps {
  zones?: any[];
}

export default function TrafficMap({ zones }: TrafficMapProps) {
  return (
    <div>
      <h2>Traffic Map</h2>
      {zones ? <p>Zones: {zones.length}</p> : <p>Loading...</p>}
    </div>
  );
}
