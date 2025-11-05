import React, { useState } from 'react';
import Header from '../components/Header';
import FilterSidebar from '../components/FilterSidebar';
import MainContent from '../components/MainContent';

const FundView = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  return (
    <div
      className="relative flex h-auto min-h-screen w-full flex-col bg-white group/design-root overflow-x-hidden"
      style={{fontFamily: 'Inter, "Noto Sans", sans-serif'}}
    >
      <div className="layout-container flex h-full grow flex-col">
        <Header onSearch={handleSearch} />
        <div className="gap-1 px-6 flex flex-1 justify-center py-5">
          <FilterSidebar />
          <MainContent searchQuery={searchQuery} />
        </div>
      </div>
    </div>
  );
};

export default FundView;
