// src/components/search/AdvancedSearch.tsx
import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';

interface SearchParams {
  query: string;
  filters: Record<string, string>;
  dateRange: { start: string; end: string };
}

interface SearchField {
  name: string;
  label: string;
  type: 'text' | 'select' | 'date';
  options?: { value: string; label: string }[];
}

interface AdvancedSearchProps {
  onSearch: (params: SearchParams) => void;
  fields: SearchField[];
  placeholder?: string;
}

export default function AdvancedSearch({
  onSearch,
  fields,
  placeholder = "Search..."
}: AdvancedSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [dateRange, setDateRange] = useState({ start: '', end: '' });

  const handleSearch = () => {
    onSearch({
      query: searchTerm,
      filters,
      dateRange
    });
  };

  const handleClear = () => {
    setSearchTerm('');
    setFilters({});
    setDateRange({ start: '', end: '' });
    onSearch({ query: '', filters: {}, dateRange: { start: '', end: '' } });
  };

  return (
    <div className="relative">
      {/* Search Bar */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder={placeholder}
            className="w-full pl-10 pr-4 py-2 border rounded-lg dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 border rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          <Filter className="w-5 h-5" />
        </button>
        {(searchTerm || Object.keys(filters).length > 0) && (
          <button onClick={handleClear} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        )}
        <button
          onClick={handleSearch}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      {/* Advanced Filters Panel */}
      {isOpen && (
        <div className="absolute top-full mt-2 right-0 w-96 bg-white dark:bg-gray-800 rounded-lg shadow-lg border p-4 z-50">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Advanced Filters</h3>
            <button onClick={() => setIsOpen(false)} className="text-gray-500">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            {fields.map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-medium mb-1">{field.label}</label>
                {field.type === 'select' ? (
                  <select
                    value={filters[field.name] || ''}
                    onChange={(e) => setFilters({...filters, [field.name]: e.target.value})}
                    className="w-full p-2 border rounded dark:bg-gray-700"
                  >
                    <option value="">All</option>
                    {field.options?.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                ) : field.type === 'date' ? (
                  <input
                    type="date"
                    value={filters[field.name] || ''}
                    onChange={(e) => setFilters({...filters, [field.name]: e.target.value})}
                    className="w-full p-2 border rounded dark:bg-gray-700"
                  />
                ) : (
                  <input
                    type="text"
                    value={filters[field.name] || ''}
                    onChange={(e) => setFilters({...filters, [field.name]: e.target.value})}
                    placeholder={`Filter by ${field.label}`}
                    className="w-full p-2 border rounded dark:bg-gray-700"
                  />
                )}
              </div>
            ))}

            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium mb-1">Date Range</label>
              <div className="flex gap-2">
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                  className="flex-1 p-2 border rounded dark:bg-gray-700"
                />
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                  className="flex-1 p-2 border rounded dark:bg-gray-700"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={handleSearch}
                className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
              >
                Apply Filters
              </button>
              <button
                onClick={handleClear}
                className="flex-1 border py-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}