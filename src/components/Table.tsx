import React from 'react';

interface Fund {
  name: string;
  aum: string;
  cagr1y: string;
  cagr3y: string;
  cagr_till_date: string;
}

interface TableProps {
  funds: Fund[];
}

const Table: React.FC<TableProps> = ({ funds }) => {
  return (
    <div className="px-4 py-3 @container">
      <div className="flex overflow-hidden rounded-lg border border-[#dbe0e6] bg-white">
        <table className="flex-1">
          <thead>
            <tr className="bg-white">
              <th className="px-4 py-3 text-left text-[#111418] w-[400px] text-sm font-medium leading-normal">
                Fund Name
              </th>
              <th className="px-4 py-3 text-left text-[#111418] w-[400px] text-sm font-medium leading-normal">AUM</th>
              <th className="px-4 py-3 text-left text-[#111418] w-[400px] text-sm font-medium leading-normal">1Y CAGR</th>
              <th className="px-4 py-3 text-left text-[#111418] w-[400px] text-sm font-medium leading-normal">3Y CAGR</th>
              <th className="px-4 py-3 text-left text-[#111418] w-[400px] text-sm font-medium leading-normal">
                Till Date CAGR
              </th>
            </tr>
          </thead>
          <tbody>
            {funds.map((fund, index) => (
              <tr key={index} className="border-t border-t-[#dbe0e6]">
                <td className="h-[72px] px-4 py-2 w-[400px] text-[#111418] text-sm font-normal leading-normal">
                  {fund.name}
                </td>
                <td className="h-[72px] px-4 py-2 w-[400px] text-[#617589] text-sm font-normal leading-normal">{fund.aum}</td>
                <td className="h-[72px] px-4 py-2 w-[400px] text-[#617589] text-sm font-normal leading-normal">{fund.cagr1y}</td>
                <td className="h-[72px] px-4 py-2 w-[400px] text-[#617589] text-sm font-normal leading-normal">{fund.cagr3y}</td>
                <td className="h-[72px] px-4 py-2 w-[400px] text-[#617589] text-sm font-normal leading-normal">{fund.cagr_till_date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
