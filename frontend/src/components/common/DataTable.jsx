import React, { useState, useMemo } from 'react';
import { Search, ChevronLeft, ChevronRight, ArrowUpDown, Filter, Download } from 'lucide-react';

export default function DataTable({ 
  columns, 
  data, 
  loading = false, 
  searchableFields = [],
  itemsPerPage = 10,
  onRowClick = null,
  getRowKey = null,
  rowActions = null 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState('asc');

  const getValue = (item, field) => field.split('.').reduce((obj, key) => obj?.[key], item);

  const filteredData = useMemo(() => {
    let result = [...data];

    if (searchTerm && searchableFields.length > 0) {
      result = result.filter((item) =>
        searchableFields.some((field) => {
          const value = getValue(item, field);
          return value?.toString().toLowerCase().includes(searchTerm.toLowerCase());
        })
      );
    }

    if (sortField) {
      result.sort((a, b) => {
        const aValue = getValue(a, sortField);
        const bValue = getValue(b, sortField);
        const comparison = aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
        return sortOrder === 'asc' ? comparison : -comparison;
      });
    }

    return result;
  }, [data, searchTerm, sortField, sortOrder, searchableFields]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIdx, startIdx + itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-200">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-cyan-500 mx-auto"></div>
          <p className="text-sm text-slate-600 font-semibold">Loading data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search & Filter Bar */}
      {searchableFields.length > 0 && (
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search records..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-12 pr-4 py-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all hover:border-slate-300"
            />
          </div>
          <button className="p-3 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-200">
            <Filter className="h-5 w-5 text-slate-600" />
          </button>
          <button className="p-3 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors duration-200">
            <Download className="h-5 w-5 text-slate-600" />
          </button>
        </div>
      )}

      {/* Table Container */}
      <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            {/* Table Header */}
            <thead className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
              <tr>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    onClick={() => col.sortable !== false && handleSort(col.key)}
                    className={`px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider ${
                      col.sortable !== false ? 'cursor-pointer hover:bg-slate-200 transition-colors' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {col.label}
                      {col.sortable !== false && (
                        <ArrowUpDown className={`h-3.5 w-3.5 transition-all ${
                          sortField === col.key ? 'text-cyan-600 opacity-100' : 'text-slate-400 opacity-0 group-hover:opacity-50'
                        }`} />
                      )}
                    </div>
                  </th>
                ))}
                {rowActions && <th className="px-6 py-4 text-xs font-bold text-slate-700 uppercase tracking-wider">Actions</th>}
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-slate-200">
              {paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + (rowActions ? 1 : 0)} className="px-6 py-16 text-center">
                    <div className="space-y-3">
                      <div className="text-slate-400">
                        <Search className="h-12 w-12 mx-auto opacity-50" />
                      </div>
                      <p className="text-slate-600 font-semibold">No records found</p>
                      <p className="text-slate-500 text-sm">Try adjusting your search or filter criteria</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedData.map((row, idx) => (
                  <tr
                    key={getRowKey ? getRowKey(row) : row._id || idx}
                    onClick={() => onRowClick?.(row)}
                    className={`transition-colors duration-150 border-b-0 ${
                      onRowClick ? 'hover:bg-cyan-50 cursor-pointer' : 'hover:bg-slate-50'
                    }`}
                  >
                    {columns.map((col) => (
                      <td key={col.key} className="px-6 py-4 text-sm text-slate-700 font-medium">
                        {col.render ? col.render(row[col.key], row) : row[col.key]}
                      </td>
                    ))}
                    {rowActions && (
                      <td className="px-6 py-4 text-sm space-x-2 flex gap-2">
                        {rowActions(row)}
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg border border-slate-200">
          <p className="text-xs text-slate-600 font-semibold">
            Showing <span className="text-cyan-600">{startIdx + 1}</span> to <span className="text-cyan-600">{Math.min(startIdx + itemsPerPage, filteredData.length)}</span> of <span className="text-cyan-600">{filteredData.length}</span> records
          </p>
          <div className="flex gap-2 items-center">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-2 border border-slate-200 rounded-lg hover:bg-white hover:border-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronLeft className="h-4 w-4 text-slate-600" />
            </button>
            
            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const page = i + 1;
                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                      currentPage === page
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                        : 'border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-white'
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
              {totalPages > 5 && <span className="text-slate-400 text-xs font-semibold">...</span>}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-2 border border-slate-200 rounded-lg hover:bg-white hover:border-slate-300 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
            >
              <ChevronRight className="h-4 w-4 text-slate-600" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
