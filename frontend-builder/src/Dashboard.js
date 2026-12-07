import React from 'react';
import { Row, Col } from 'react-bootstrap';
import Sidebar from './components/Sidebar';
import ModeSelector from './components/ModeSelector';
import ActionButtons from './components/ActionButtons';
import DeviceClock from './components/DeviceClock';

const Dashboard = () => {
  return(
    <Sidebar>
      <DeviceClock />
      <hr />
      <Row className="justify-content-center text-center mb-3"><Col md="6"><ModeSelector /></Col></Row>
      <hr />
      <ActionButtons />
    </Sidebar>
  );
}
export default Dashboard;
