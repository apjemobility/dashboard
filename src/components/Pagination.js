import React from 'react';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const pageNumbers = [];
  const maxPagesToShow = 5;

  let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
  let endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);

  if (endPage - startPage + 1 < maxPagesToShow) {
    startPage = Math.max(1, endPage - maxPagesToShow + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="flex items-center justify-center p-4">
      <a href="#" className="flex size-10 items-center justify-center" onClick={() => onPageChange(currentPage - 1)}>
        <div className="text-[#111418]">
          <svg xmlns="http://www.w3.org/2000/svg" width="18px" height="18px" fill="currentColor" viewBox="0 0 256 256">
            <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"></path>
          </svg>
        </div>
      </a>
      <a href="#" className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-[#111418] rounded-full" onClick={() => onPageChange(currentPage - 1)}>Previous</a>
      {startPage > 1 && (
        <>
          <a href="#" className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-[#111418] rounded-full" onClick={() => onPageChange(1)}>1</a>
          <span className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-[#111418] rounded-full">...</span>
        </>
      )}
      {pageNumbers.map(number => (
        <a
          key={number}
          href="#"
          className={`text-sm font-normal leading-normal flex size-10 items-center justify-center text-[#111418] rounded-full ${currentPage === number ? 'bg-[#f0f2f4] font-bold' : ''}`}
          onClick={() => onPageChange(number)}
        >
          {number}
        </a>
      ))}
      {endPage < totalPages && (
        <>
          <span className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-[#111418] rounded-full">...</span>
          <a href="#" className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-[#111418] rounded-full" onClick={() => onPageChange(totalPages)}>{totalPages}</a>
        </>
      )}
      <a href="#" className="text-sm font-normal leading-normal flex size-10 items-center justify-center text-[#111418] rounded-full" onClick={() => onPageChange(currentPage + 1)}>Next</a>
      <a href="#" className="flex size-10 items-center justify-center" onClick={() => onPageChange(currentPage + 1)}>
        <div className="text-[#111418]">
          <svg xmlns="http://www.w3.org/2000/svg" width="18px" height="18px" fill="currentColor" viewBox="0 0 256 256">
            <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"></path>
          </svg>
        </div>
      </a>
    </div>
  );
};

export default Pagination;
