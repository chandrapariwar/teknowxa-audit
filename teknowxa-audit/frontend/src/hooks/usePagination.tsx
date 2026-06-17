import { useState, useCallback } from 'react';

export function usePagination(initialPage = 1, initialLimit = 10) {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [itemsPerPage] = useState(initialLimit);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const updatePagination = useCallback((total, pageSize) => {
    setTotalItems(total);
    const pages = Math.ceil(total / pageSize);
    setTotalPages(pages);
  }, []);

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(prev => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(prev => prev - 1);
  };

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return {
    currentPage,
    itemsPerPage,
    totalItems,
    totalPages,
    updatePagination,
    nextPage,
    prevPage,
    goToPage
  };
}