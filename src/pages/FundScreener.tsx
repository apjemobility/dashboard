import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Filters from '../components/Filters';
import MainContent from '../components/MainContent';
import { funds as allFunds } from '../data/funds';

const FundScreener: React.FC = () => {
  const [funds, setFunds] = useState(allFunds);

  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col bg-white group/design-root overflow-x-hidden" style={{fontFamily: 'Inter, "Noto Sans", sans-serif'}}>
      <div className="layout-container flex h-full grow flex-col">
        <Header />
        <div className="gap-1 px-6 flex flex-1 justify-center py-5">
          <Filters />
          <MainContent funds={funds} />
        </div>
      </div>
    </div>
  );
};

export default FundScreener;
