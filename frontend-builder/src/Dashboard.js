import React, { useEffect, useState } from 'react';
import { Row, Col } from 'react-bootstrap';
import Sidebar from './components/Sidebar';
import ModeSelector from './components/ModeSelector';
import ActionButtons from './components/ActionButtons';
import { getDeviceNow } from './components/Login-Sys';

const Dashboard = () => {
  const [time, setTime] = useState(getDeviceNow());

  useEffect(() => {
    const intervalId = setInterval(() => setTime(getDeviceNow()), 1000);
    return () => clearInterval(intervalId);
  }, []);

  const dateOptions = { timeZone: 'Europe/Warsaw' };
  const weekday = time.toLocaleDateString('pl-PL', { ...dateOptions, weekday: 'long' });

  return(
    <Sidebar>
      <Row className="justify-content-center mb-3"><Col md="3"><div className="bg-secondary-subtle border border-primary-subtle text-white p-3 rounded text-center">
        <h3 className="text-primary">{time.toLocaleDateString('pl-PL', dateOptions)}</h3>
        <h2 className='text-primary'>{weekday.charAt(0).toUpperCase() + weekday.slice(1)}</h2>
        <h3 className='text-primary'>{time.toLocaleTimeString('pl-PL', dateOptions)}</h3>
      </div></Col></Row>
      <hr />
      <Row className="justify-content-center text-center mb-3"><Col md="6"><ModeSelector /></Col></Row>
      <hr />
      <ActionButtons />
    </Sidebar>
  );
}
export default Dashboard;
