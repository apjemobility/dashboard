import React, { useState, useEffect } from 'react';
import Pagination from './Pagination';

const MainContent = ({ searchQuery }) => {
  const [funds, setFunds] = useState([]);
  const [filteredFunds, setFilteredFunds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [fundsPerPage] = useState(10);

  useEffect(() => {
    const fetchFunds = async () => {
      try {
        const response = await fetch('https://api.mfapi.in/mf?limit=100');
        const data = await response.json();
        setFunds(data);
        setFilteredFunds(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching funds:', error);
        setLoading(false);
      }
    };

    fetchFunds();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const lowercasedQuery = searchQuery.toLowerCase();
      const filtered = funds.filter((fund) =>
        fund.schemeName.toLowerCase().includes(lowercasedQuery)
      );
      setFilteredFunds(filtered);
    } else {
      setFilteredFunds(funds);
    }
    setCurrentPage(1);
  }, [searchQuery, funds]);

  // Get current funds
  const indexOfLastFund = currentPage * fundsPerPage;
  const indexOfFirstFund = indexOfLastFund - fundsPerPage;
  const currentFunds = filteredFunds.slice(indexOfFirstFund, indexOfLastFund);

  // Change page
  const onPageChange = (pageNumber) => setCurrentPage(pageNumber);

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
      <p className="text-[#617589] text-sm font-normal leading-normal pb-3 pt-1 px-4">
        Showing {indexOfFirstFund + 1} to {indexOfLastFund} of {filteredFunds.length} funds
      </p>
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
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-4">Loading...</td>
                </tr>
              ) : (
                currentFunds.map((fund) => (
                  <tr key={fund.schemeCode} className="border-t border-t-[#dbe0e6]">
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#111418] text-sm font-normal leading-normal">
                      {fund.schemeName}
                    </td>
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#617589] text-sm font-normal leading-normal">₹500 Cr</td>
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#617589] text-sm font-normal leading-normal">12.5%</td>
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#617589] text-sm font-normal leading-normal">8.2%</td>
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#617589] text-sm font-normal leading-normal">10.1%</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={Math.ceil(filteredFunds.length / fundsPerPage)}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default MainContent;
