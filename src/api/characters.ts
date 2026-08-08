import { api } from './client'
import type { Character, CharacterFilters, CharacterPage, Episode } from '@/types'

export async function fetchCharacters(filters: CharacterFilters): Promise<CharacterPage> {
  const { data } = await api.get<CharacterPage>('/character', {
    params: {
      page: filters.page ?? 1,
      name: filters.name || undefined,
      status: filters.status || undefined,
      species: filters.species || undefined,
      gender: filters.gender || undefined,
    },
  })
  return data
}

export async function fetchCharacterById(id: number | string): Promise<Character> {
  const { data } = await api.get<Character>(`/character/${id}`)
  return data
}

export async function fetchCharactersByIds(ids: number[]): Promise<Character[]> {
  if (ids.length === 0) return []
  const { data } = await api.get<Character | Character[]>(`/character/${ids.join(',')}`)
  return Array.isArray(data) ? data : [data]
}

export async function fetchEpisodesByUrls(urls: string[]): Promise<Episode[]> {
  if (urls.length === 0) return []
  const ids = urls.map((u) => u.split('/').pop()).join(',')
  const { data } = await api.get<Episode | Episode[]>(`/episode/${ids}`)
  return Array.isArray(data) ? data : [data]
}
