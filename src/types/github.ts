export interface GitHubRepository {
  id: number
  name: string
  full_name: string
  html_url: string
  description: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
  updated_at: string
  private: boolean
}

export type GitHubApiError = {
  message: string
  documentation_url?: string
}
