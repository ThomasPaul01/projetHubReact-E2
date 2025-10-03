import React from 'react';
import './SearchFilter.css';

export interface SearchFilterProps {
    searchTerm: string;
    onSearchChange: (term: string) => void;
    sortOption: string;
    onSortChange: (option: string) => void;
}

const SearchFilter: React.FC<SearchFilterProps> = ({
    searchTerm,
    onSearchChange,
    sortOption,
    onSortChange
}) => {
    return (
        <div className="search-filter-container">
            <form className="search" role="search" aria-label="Recherche de collaborateurs">
                <label className="sr-only" htmlFor="search">
                    Rechercher un collaborateur
                </label>
                <div className="search-container">
                    <input 
                        id="search" 
                        name="search" 
                        type="search" 
                        placeholder="Rechercher…" 
                        inputMode="search" 
                        aria-describedby="search-suggestions" 
                        aria-autocomplete="list" 
                        aria-expanded="false" 
                        aria-label="Rechercher par nom, email ou entreprise"
                        value={searchTerm}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>
            </form>
            <div className="filter-container">
                <label className="sr-only" htmlFor="sort-filter">
                    Trier la liste des collaborateurs
                </label>
                <select 
                    id="sort-filter" 
                    className="sort-select" 
                    aria-label="Options de tri des collaborateurs"
                    value={sortOption}
                    onChange={(e) => onSortChange(e.target.value)}
                >
                    <option value="">Trier par</option>
                    <option value="name-asc">Nom A-Z</option>
                    <option value="name-desc">Nom Z-A</option>
                    <option value="todos-completed-asc">Moins de todos complétés</option>
                    <option value="todos-completed-desc">Plus de todos complétés</option>
                </select>
            </div>
        </div>
    );
};

export default SearchFilter;