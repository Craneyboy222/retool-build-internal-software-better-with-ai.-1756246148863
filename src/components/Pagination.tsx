import React from 'react';
import { usePagination, DOTS } from '../hooks/usePagination';
import classNames from 'classnames';

type PaginationProps = {
  onPageChange: (page: number) => void;
  totalCount: number;
  siblingCount?: number;
  currentPage: number;
  pageSize: number;
  className?: string;
};

const Pagination: React.FC<PaginationProps> = ({
  onPageChange,
  totalCount,
  siblingCount = 1,
  currentPage,
  pageSize,
  className
}) => {
  const paginationRange = usePagination({
    currentPage,
    totalCount,
    siblingCount,
    pageSize
  });

  if (currentPage === 0 || paginationRange.length < 2) {
    return null;
  }

  const onNext = () => {
    onPageChange(currentPage + 1);
  };

  const onPrevious = () => {
    onPageChange(currentPage - 1);
  };

  let lastPage = paginationRange[paginationRange.length - 1];
  return (
    <ul
      className={classNames('pagination-container', className)}
      aria-label="Pagination Navigation"
    >
      <li
        className={classNames('pagination-item', {
          disabled: currentPage === 1
        })}
        onClick={onPrevious}
        aria-label="Previous Page"
        role="button"
        tabIndex={0}
      >
        &laquo;
      </li>
      {paginationRange.map((pageNumber, idx) => {
        if (pageNumber === DOTS) {
          return <li key={idx} className="pagination-item dots">&hellip;</li>;
        }

        return (
          <li
            key={idx}
            className={classNames('pagination-item', {
              selected: pageNumber === currentPage
            })}
            onClick={() => onPageChange(pageNumber)}
            aria-label={`Page ${pageNumber}`}
            role="button"
            tabIndex={0}
          >
            {pageNumber}
          </li>
        );
      })}
      <li
        className={classNames('pagination-item', {
          disabled: currentPage === lastPage
        })}
        onClick={onNext}
        aria-label="Next Page"
        role="button"
        tabIndex={0}
      >
        &raquo;
      </li>
    </ul>
  );
};

export default Pagination;
