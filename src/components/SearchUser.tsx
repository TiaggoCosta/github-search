import { useState } from 'react'

interface SearchUserProps {
  readonly onSearch: (username: string) => void
  readonly disabled?: boolean
}

export function SearchUser({ onSearch, disabled }: SearchUserProps) {
  const [username, setUsername] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(username.trim())
  }

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input
        type="text"
        value={username}
        onChange={e => setUsername(e.target.value)}
        placeholder="Digite um nome de usuário do GitHub"
        disabled={disabled}
        required
      />
      <button type="submit" disabled={disabled}>
        {disabled ? 'Buscando...' : 'Buscar'}
      </button>
    </form>
  )
}
