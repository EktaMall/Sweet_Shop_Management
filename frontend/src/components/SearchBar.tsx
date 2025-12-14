import './SearchBar.css';

interface SearchBarProps {
  searchParams: {
    name: string;
    category: string;
    minPrice: string;
    maxPrice: string;
  };
  onSearchChange: (params: any) => void;
  onSearch: () => void;
  onClear?: () => void;
}

export default function SearchBar({ searchParams, onSearchChange, onSearch, onClear }: SearchBarProps) {
  const handleChange = (field: string, value: string) => {
    onSearchChange({ ...searchParams, [field]: value });
  };

  const handleClear = () => {
    onSearchChange({ name: '', category: '', minPrice: '', maxPrice: '' });
    if (onClear) {
      onClear();
    } else {
      // Fallback: trigger search to show all sweets
      setTimeout(() => onSearch(), 0);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="search-bar">
      <div className="search-group">
        <input
          type="text"
          placeholder="Search by name..."
          value={searchParams.name}
          onChange={(e) => handleChange('name', e.target.value)}
          onKeyPress={handleKeyPress}
          className="search-input"
        />
      </div>
      <div className="search-group">
        <input
          type="text"
          placeholder="Category..."
          value={searchParams.category}
          onChange={(e) => handleChange('category', e.target.value)}
          onKeyPress={handleKeyPress}
          className="search-input"
        />
      </div>
      <div className="search-group">
        <input
          type="number"
          step="0.01"
          placeholder="Min price"
          value={searchParams.minPrice}
          onChange={(e) => handleChange('minPrice', e.target.value)}
          onKeyPress={handleKeyPress}
          className="search-input"
        />
      </div>
      <div className="search-group">
        <input
          type="number"
          step="0.01"
          placeholder="Max price"
          value={searchParams.maxPrice}
          onChange={(e) => handleChange('maxPrice', e.target.value)}
          onKeyPress={handleKeyPress}
          className="search-input"
        />
      </div>
      <button onClick={onSearch} className="btn-search">
        Search
      </button>
      {(searchParams.name || searchParams.category || searchParams.minPrice || searchParams.maxPrice) && (
        <button onClick={handleClear} className="btn-clear">
          Clear
        </button>
      )}
    </div>
  );
}

