import { useState, useEffect, useRef } from 'react'
import './Search.css'

function Search({ 
  onSearch, 
  placeholder = "Search...", 
  autoComplete = true,
  suggestions = []
}) {
  const [query, setQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [filteredSuggestions, setFilteredSuggestions] = useState([])
  const [activeSuggestion, setActiveSuggestion] = useState(-1)
  const searchRef = useRef(null)
  const suggestionsRef = useRef(null)

  useEffect(() => {
    if (query && autoComplete && suggestions.length > 0) {
      const filtered = suggestions.filter(item =>
        item.toLowerCase().includes(query.toLowerCase())
      )
      setFilteredSuggestions(filtered)
      setShowSuggestions(filtered.length > 0)
    } else {
      setShowSuggestions(false)
      setFilteredSuggestions([])
    }
  }, [query, suggestions, autoComplete])

  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false)
        setActiveSuggestion(-1)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleInputChange = (e) => {
    const value = e.target.value
    setQuery(value)
    setActiveSuggestion(-1)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
      setShowSuggestions(false)
      setActiveSuggestion(-1)
    }
  }

  const handleKeyDown = (e) => {
    if (!showSuggestions) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveSuggestion(prev => 
        prev < filteredSuggestions.length - 1 ? prev + 1 : 0
      )
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveSuggestion(prev => 
        prev > 0 ? prev - 1 : filteredSuggestions.length - 1
      )
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (activeSuggestion >= 0) {
        setQuery(filteredSuggestions[activeSuggestion])
        onSearch(filteredSuggestions[activeSuggestion])
      } else {
        handleSubmit(e)
      }
      setShowSuggestions(false)
      setActiveSuggestion(-1)
    } else if (e.key === 'Escape') {
      setShowSuggestions(false)
      setActiveSuggestion(-1)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion)
    onSearch(suggestion)
    setShowSuggestions(false)
    setActiveSuggestion(-1)
  }

  const clearSearch = () => {
    setQuery('')
    setShowSuggestions(false)
    setActiveSuggestion(-1)
    onSearch('')
  }

  return (
    <div className="search-container" ref={searchRef}>
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-container">
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => {
              if (filteredSuggestions.length > 0) {
                setShowSuggestions(true)
              }
            }}
            placeholder={placeholder}
            className="search-input"
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              className="search-clear"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
          <button type="submit" className="search-button" aria-label="Search">
            🔍
          </button>
        </div>
      </form>

      {showSuggestions && filteredSuggestions.length > 0 && (
        <ul className="search-suggestions" ref={suggestionsRef}>
          {filteredSuggestions.map((suggestion, index) => (
            <li
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className={`suggestion-item ${index === activeSuggestion ? 'active' : ''}`}
            >
              {suggestion}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Search