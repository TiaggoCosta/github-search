import React, { useState, useMemo, useCallback } from 'react'
import { useFetch } from './hooks/useFetch'
import type { GitHubRepository } from './types/github'
import { RepositoryList } from './components/RepositoryList'
import { useDebounce } from './hooks/useDebounce'
import './App.css'

interface TopStarredReposProps {
  repos: GitHubRepository[]
}

const TopStarredRepos = ({ repos }: TopStarredReposProps) => {
  return (
    <div className="top-repos">
      <h2>Top Starred Repositories</h2>
      <ul>
        {repos.map(repo => (
          <li key={repo.id}>
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
              {repo.name} (⭐ {repo.stargazers_count})
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function App() {
  const [inputUsername, setInputUsername] = useState('')
  const debouncedUsername = useDebounce(inputUsername, 800)

  const apiUrl = debouncedUsername
    ? `https://api.github.com/users/${debouncedUsername}/repos?sort=updated&per_page=100`
    : ''

  const { data, loading, error } = useFetch<GitHubRepository[]>(apiUrl)

  const starredRepos = useMemo(() => {
    console.log('Calculando repositórios mais populares...')
    return (
      data
        ?.filter(repo => repo.stargazers_count > 0)
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 5) ?? []
    )
  }, [data])

  const handleSearch = useCallback((username: string) => {
    setInputUsername(username)
  }, [])

  return (
    <div className="app">
      <h1>GitHub Repository Finder</h1>
      <SearchUser onSearch={handleSearch} />
      {debouncedUsername && (
        <>
          <RepositoryList
            repositories={data || []}
            loading={loading}
            error={error}
          />
          {starredRepos.length > 0 && <TopStarredRepos repos={starredRepos} />}
        </>
      )}
    </div>
  )
}

// Componente SearchUser otimizado com React.memo
const SearchUser = React.memo(
  ({ onSearch }: { onSearch: (username: string) => void }) => {
    const [input, setInput] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault()
      onSearch(input)
    }

    return (
      <form onSubmit={handleSubmit} className="search-form">
        <input
          type="text"
          value={input}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setInput(e.target.value)
          }
          placeholder="Digite um nome de usuário do GitHub"
          required
        />
        <button type="submit">Buscar</button>
      </form>
    )
  }
)

SearchUser.displayName = 'SearchUser'
