import React, { useState, useMemo } from 'react';
import './DataTable.css';

const DataTable = ({ 
    data = [], 
    columns = [], 
    title,
    subtitle,
    searchable = true,
    sortable = true,
    filterable = true,
    paginated = true,
    pageSize = 10,
    selectable = false,
    onSelectionChange,
    actions = [],
    exportable = false,
    onExport
}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedRows, setSelectedRows] = useState([]);
    const [filters, setFilters] = useState({});

    // Filter data based on search term and filters
    const filteredData = useMemo(() => {
        let filtered = data;

        // Apply search filter
        if (searchTerm) {
            filtered = filtered.filter(row =>
                columns.some(column => {
                    const value = row[column.key];
                    return value && value.toString().toLowerCase().includes(searchTerm.toLowerCase());
                })
            );
        }

        // Apply column filters
        Object.entries(filters).forEach(([key, value]) => {
            if (value) {
                filtered = filtered.filter(row => {
                    const rowValue = row[key];
                    if (typeof value === 'string') {
                        return rowValue && rowValue.toString().toLowerCase().includes(value.toLowerCase());
                    }
                    return rowValue === value;
                });
            }
        });

        return filtered;
    }, [data, searchTerm, filters, columns]);

    // Sort data
    const sortedData = useMemo(() => {
        if (!sortConfig.key) return filteredData;

        return [...filteredData].sort((a, b) => {
            const aValue = a[sortConfig.key];
            const bValue = b[sortConfig.key];

            if (aValue === null || aValue === undefined) return 1;
            if (bValue === null || bValue === undefined) return -1;

            if (typeof aValue === 'string' && typeof bValue === 'string') {
                const comparison = aValue.localeCompare(bValue);
                return sortConfig.direction === 'asc' ? comparison : -comparison;
            }

            if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
    }, [filteredData, sortConfig]);

    // Paginate data
    const paginatedData = useMemo(() => {
        if (!paginated) return sortedData;
        
        const startIndex = (currentPage - 1) * pageSize;
        return sortedData.slice(startIndex, startIndex + pageSize);
    }, [sortedData, currentPage, pageSize, paginated]);

    const totalPages = Math.ceil(sortedData.length / pageSize);

    const handleSort = (key) => {
        if (!sortable) return;
        
        setSortConfig(prevConfig => ({
            key,
            direction: prevConfig.key === key && prevConfig.direction === 'asc' ? 'desc' : 'asc'
        }));
    };

    const handleSelectRow = (rowId) => {
        const newSelection = selectedRows.includes(rowId)
            ? selectedRows.filter(id => id !== rowId)
            : [...selectedRows, rowId];
        
        setSelectedRows(newSelection);
        if (onSelectionChange) {
            onSelectionChange(newSelection);
        }
    };

    const handleSelectAll = () => {
        const allIds = paginatedData.map(row => row.id);
        const newSelection = selectedRows.length === allIds.length ? [] : allIds;
        setSelectedRows(newSelection);
        if (onSelectionChange) {
            onSelectionChange(newSelection);
        }
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }));
        setCurrentPage(1);
    };

    const exportToCSV = () => {
        if (!onExport) return;
        
        const headers = columns.map(col => col.header);
        const csvData = sortedData.map(row =>
            columns.map(col => {
                const value = row[col.key];
                return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
            })
        );

        const csvContent = [headers, ...csvData]
            .map(row => row.join(','))
            .join('\n');

        onExport(csvContent);
    };

    const getSortIcon = (columnKey) => {
        if (sortConfig.key !== columnKey) return '↕️';
        return sortConfig.direction === 'asc' ? '↑' : '↓';
    };

    const renderCellContent = (row, column) => {
        const value = row[column.key];
        
        if (column.render) {
            return column.render(value, row);
        }
        
        if (column.type === 'badge') {
            return (
                <span className={`table-badge ${column.getBadgeClass ? column.getBadgeClass(value) : ''}`}>
                    {value}
                </span>
            );
        }
        
        if (column.type === 'date') {
            return new Date(value).toLocaleDateString();
        }
        
        if (column.type === 'currency') {
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD'
            }).format(value);
        }
        
        return value;
    };

    return (
        <div className="data-table-container">
            {/* Header */}
            {(title || subtitle) && (
                <div className="table-header">
                    {title && <h3 className="table-title">{title}</h3>}
                    {subtitle && <p className="table-subtitle">{subtitle}</p>}
                </div>
            )}

            {/* Controls */}
            <div className="table-controls">
                <div className="table-controls-left">
                    {searchable && (
                        <div className="search-container">
                            <input
                                type="text"
                                placeholder="Search..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="table-search"
                            />
                            <span className="search-icon">🔍</span>
                        </div>
                    )}
                    
                    {filterable && (
                        <div className="filters-container">
                            {columns
                                .filter(col => col.filterable)
                                .map(column => (
                                    <select
                                        key={column.key}
                                        value={filters[column.key] || ''}
                                        onChange={(e) => handleFilterChange(column.key, e.target.value)}
                                        className="table-filter"
                                    >
                                        <option value="">All {column.header}</option>
                                        {column.filterOptions?.map(option => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                ))
                            }
                        </div>
                    )}
                </div>

                <div className="table-controls-right">
                    {selectedRows.length > 0 && (
                        <div className="selection-info">
                            {selectedRows.length} selected
                        </div>
                    )}
                    
                    {actions.length > 0 && selectedRows.length > 0 && (
                        <div className="bulk-actions">
                            {actions.map((action, index) => (
                                <button
                                    key={index}
                                    onClick={() => action.handler(selectedRows)}
                                    className={`bulk-action-btn ${action.className || ''}`}
                                >
                                    {action.icon && <span className="action-icon">{action.icon}</span>}
                                    {action.label}
                                </button>
                            ))}
                        </div>
                    )}
                    
                    {exportable && (
                        <button onClick={exportToCSV} className="export-btn">
                            <span className="export-icon">📊</span>
                            Export CSV
                        </button>
                    )}
                </div>
            </div>

            {/* Table */}
            <div className="table-wrapper">
                <table className="data-table">
                    <thead>
                        <tr>
                            {selectable && (
                                <th className="select-column">
                                    <input
                                        type="checkbox"
                                        checked={selectedRows.length === paginatedData.length && paginatedData.length > 0}
                                        onChange={handleSelectAll}
                                        className="select-checkbox"
                                    />
                                </th>
                            )}
                            {columns.map(column => (
                                <th
                                    key={column.key}
                                    className={`table-header-cell ${sortable && column.sortable !== false ? 'sortable' : ''}`}
                                    onClick={() => column.sortable !== false && handleSort(column.key)}
                                    style={{ width: column.width }}
                                >
                                    <div className="header-content">
                                        <span>{column.header}</span>
                                        {sortable && column.sortable !== false && (
                                            <span className="sort-icon">
                                                {getSortIcon(column.key)}
                                            </span>
                                        )}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length + (selectable ? 1 : 0)} className="empty-state">
                                    <div className="empty-content">
                                        <span className="empty-icon">📭</span>
                                        <p>No data available</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            paginatedData.map((row, index) => (
                                <tr
                                    key={row.id || index}
                                    className={`table-row ${selectedRows.includes(row.id) ? 'selected' : ''}`}
                                >
                                    {selectable && (
                                        <td className="select-column">
                                            <input
                                                type="checkbox"
                                                checked={selectedRows.includes(row.id)}
                                                onChange={() => handleSelectRow(row.id)}
                                                className="select-checkbox"
                                            />
                                        </td>
                                    )}
                                    {columns.map(column => (
                                        <td
                                            key={column.key}
                                            className={`table-cell ${column.className || ''}`}
                                        >
                                            {renderCellContent(row, column)}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {paginated && totalPages > 1 && (
                <div className="table-pagination">
                    <div className="pagination-info">
                        Showing {((currentPage - 1) * pageSize) + 1} to {Math.min(currentPage * pageSize, sortedData.length)} of {sortedData.length} entries
                    </div>
                    
                    <div className="pagination-controls">
                        <button
                            onClick={() => setCurrentPage(1)}
                            disabled={currentPage === 1}
                            className="pagination-btn"
                        >
                            ⏮️
                        </button>
                        <button
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}
                            className="pagination-btn"
                        >
                            ◀️
                        </button>
                        
                        <div className="page-numbers">
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                let pageNum;
                                if (totalPages <= 5) {
                                    pageNum = i + 1;
                                } else if (currentPage <= 3) {
                                    pageNum = i + 1;
                                } else if (currentPage >= totalPages - 2) {
                                    pageNum = totalPages - 4 + i;
                                } else {
                                    pageNum = currentPage - 2 + i;
                                }
                                
                                return (
                                    <button
                                        key={pageNum}
                                        onClick={() => setCurrentPage(pageNum)}
                                        className={`page-number ${currentPage === pageNum ? 'active' : ''}`}
                                    >
                                        {pageNum}
                                    </button>
                                );
                            })}
                        </div>
                        
                        <button
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                            disabled={currentPage === totalPages}
                            className="pagination-btn"
                        >
                            ▶️
                        </button>
                        <button
                            onClick={() => setCurrentPage(totalPages)}
                            disabled={currentPage === totalPages}
                            className="pagination-btn"
                        >
                            ⏭️
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DataTable;