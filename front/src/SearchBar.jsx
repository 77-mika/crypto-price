import { useEffect, useState } from "react";

export default function SearchBar({ onSelect }) {
    const [query, setQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);

    useEffect(() => {
        if (query.length < 2) {
            setSuggestions([]);
            return;
        }
        const handler = setTimeout(async () => {
            try {
                const res = await fetch(
                    `https://api.coingecko.com/api/v3/search?query=${query}`
                );
                const data = await res.json();
                setSuggestions(data.coins || []);
            } catch (err) {
                console.error(err);
            }
        }, 1000);
    }, [query]);

    return (
        <div className="searchbar">
            <input
                type="text"
                className="search-input"
                placeholder="Search a coin (e.g., Bitcoin)"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            {suggestions.length > 0 && (
                <ul className="suggestions-list">
                    {suggestions.slice(0, 5).map((coin) => (
                        <li
                            key={coin.id}
                            className="suggestion-item"
                            onClick={() => onSelect(coin)}
                        >
                            {coin.name} ({coin.symbol.toUpperCase()})
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
