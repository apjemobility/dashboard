import React from 'react';
import Table from './Table';
import Pagination from './Pagination';
import CallToAction from './CallToAction';

interface Fund {
  name: string;
  aum: string;
  cagr1y: string;
  cagr3y: string;
  cagr_till_date: string;
}

interface MainContentProps {
  funds: Fund[];
}

const MainContent: React.FC<MainContentProps> = ({ funds }) => {
  return (
    <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
      <div className="flex flex-wrap justify-between gap-3 p-4">
        <p className="text-[#111418] tracking-light text-[32px] font-bold leading-tight min-w-72">Mutual Fund Returns</p>
      </div>
      <div className="pb-3">
        <div className="flex border-b border-[#dbe0e6] px-4 gap-8">
          <a className="flex flex-col items-center justify-center border-b-[3px] border-b-[#111418] text-[#111418] pb-[13px] pt-4" href="#">
            <p className="text-[#111418] text-sm font-bold leading-normal tracking-[0.015em]">Direct Funds</p>
          </a>
          <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-[#617589] pb-[13px] pt-4" href="#">
            <p className="text-[#617589] text-sm font-bold leading-normal tracking-[0.015em]">Regular Funds</p>
          </a>
        </div>
      </div>
      <p className="text-[#617589] text-sm font-normal leading-normal pb-3 pt-1 px-4">Showing 1 to 20 of 1613 funds</p>
      <Table funds={funds} />
      <Pagination />
      <CallToAction />
    </div>
  );
};

export default MainContent;
