import {  useState, useEffect } from 'react';

interface Props {
  placeholder?: string;

  onQuery: (query: string) => void;
}

export const CustomSearchBar = ({ placeholder = 'Buscar', onQuery }: Props) => {
    const [query, setQuery] = useState('');
    
    useEffect(() => {
        const timeoutid = setTimeout(() => {
            onQuery(query);
        }, 700);

        return () => {
            clearTimeout(timeoutid);
        }
    }, [query, onQuery]);
    
    const handleSearch = () => {
        onQuery(query);
        setQuery('');
    }

    return (
        <div className="search-container">
            <input
                type="text"
                placeholder={placeholder}
                value={query}
                onChange={(event) => setQuery(event.target.value)}

                onKeyDown={(event) => {
                   if ( event.key === 'Enter') {
                    handleSearch();
                   }
                }}
            />
            <button onClick={handleSearch}>
                {"Buscar Gif"}
            </button>
        </div>)
}
