import type { GitHubRepository } from '../types/github'

interface RepositoryListProps {
  readonly repositories: readonly GitHubRepository[]
}

export function RepositoryList({ repositories }: RepositoryListProps) {
  if (repositories.length === 0) {
    return (
      <div className="empty-message">
        Nenhum repositório público encontrado.
      </div>
    )
  }

  return (
    <div className="repository-list">
      {repositories
        .filter(repo => !repo.private)
        .map(repo => (
          <div key={repo.id} className="repository-card">
            <h3>
              <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                {repo.name}
              </a>
            </h3>
            {repo.description && <p>{repo.description}</p>}
            <div className="repo-meta">
              <span>⭐ {repo.stargazers_count}</span>
              <span>⑂ {repo.forks_count}</span>
              {repo.language && <span>📝 {repo.language}</span>}
              <span>🔄 {new Date(repo.updated_at).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
    </div>
  )
}
