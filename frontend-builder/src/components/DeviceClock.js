import React, { useEffect, useState } from 'react';
import { Col, Row } from 'react-bootstrap';
import { getDeviceNow } from './Login-Sys';

const DeviceClock = ({ compact = false }) => {
  const [time, setTime] = useState(getDeviceNow());

  useEffect(() => {
    const intervalId = setInterval(() => setTime(getDeviceNow()), 1000);
    return () => clearInterval(intervalId);
  }, []);

  const dateOptions = { timeZone: 'Europe/Warsaw' };
  const date = time.toLocaleDateString('pl-PL', dateOptions);
  const weekday = time.toLocaleDateString('pl-PL', { ...dateOptions, weekday: 'long' });
  const capitalizedWeekday = weekday.charAt(0).toUpperCase() + weekday.slice(1);
  const clockTime = time.toLocaleTimeString('pl-PL', dateOptions);

  if (compact) {
    return (
      <div className="h-100 bg-secondary-subtle border border-primary-subtle rounded p-2 text-center d-flex flex-column justify-content-center">
        <div className="text-primary">{date}</div>
        <div className="text-primary">{capitalizedWeekday}</div>
        <div className="text-primary fw-bold">{clockTime}</div>
      </div>
    );
  }

  return (
    <Row className="justify-content-center mb-3">
      <Col md="3">
        <div className="bg-secondary-subtle border border-primary-subtle text-white p-3 rounded text-center">
          <h3 className="text-primary">{date}</h3>
          <h2 className="text-primary">{capitalizedWeekday}</h2>
          <h3 className="text-primary">{clockTime}</h3>
        </div>
      </Col>
    </Row>
  );
};

export default DeviceClock;
