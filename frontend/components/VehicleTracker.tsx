import React from 'react';

export interface VehicleTrackerProps {
  vehicles?: any[];
}

export default function VehicleTracker({ vehicles }: VehicleTrackerProps) {
  return (
    <div>
      <h2>Vehicle Tracker</h2>
      {vehicles ? <p>Vehicles: {vehicles.length}</p> : <p>Loading...</p>}
    </div>
  );
}
