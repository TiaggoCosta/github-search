import { useState } from 'react'
import { useFetch } from './hooks/useFetch'
import type { GitHubRepository } from './types/github'
import { SearchUser } from './components/SearchUser'
import { RepositoryList } from './components/RepositoryList'
import './App.css'

export function App() {
  const [username, setUsername] = useState('')
  const apiUrl = username
    ? `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`
    : ''

  const { data, loading, error } = useFetch<GitHubRepository[]>(apiUrl)

  return (
    <div className="app">
      <header>
        <h1>GitHub Repository Finder</h1>
        <p>Busque repositórios públicos de qualquer usuário do GitHub</p>
      </header>

      <main>
        <SearchUser onSearch={setUsername} disabled={loading} />

        {loading && (
          <div className="status-message loading">
            <div className="spinner"></div>
            <p>Buscando repositórios...</p>
          </div>
        )}

        {error && (
          <div className="status-message error">
            <p>⚠️ {error}</p>
            {error.includes('Limite') && (
              <p className="rate-limit-info">
                Você está usando a API pública do GitHub (60 requisições por
                hora). Aguarde um momento ou recarregue a página.
              </p>
            )}
          </div>
        )}

        {!loading && !error && data && (
          <div className="results-container">
            <h2>Repositórios de {username}</h2>
            <RepositoryList repositories={data} />
          </div>
        )}
      </main>

      <footer>
        <p>API pública do GitHub - Limite de 60 requisições por hora</p>
      </footer>
    </div>
  )
}
