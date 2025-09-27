import React, { createContext, ReactNode, useContext, useState } from 'react';

type SearchContextType = {
    search: string;
    setSearch: React.Dispatch<React.SetStateAction<string>>;
};

const SearchContext = createContext<SearchContextType>({
    search: '',
    setSearch: () => { },
});

type SearchProviderProps = {
    children: ReactNode;
};

export const SearchProvider = ({ children }: SearchProviderProps) => {
    const [search, setSearch] = useState<string>('');
    return (
        <SearchContext.Provider value={{ search, setSearch }}>
            {children}
        </SearchContext.Provider>
    );
};

export const useSearch = () => useContext(SearchContext);
