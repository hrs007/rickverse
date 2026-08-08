import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { fetchCharacterById, fetchCharactersByIds, fetchCharacters, fetchEpisodesByUrls } from '@/api/characters'
import type { CharacterFilters } from '@/types'

export function useCharacters(filters: CharacterFilters) {
  return useQuery({
    queryKey: ['characters', filters],
    queryFn: () => fetchCharacters(filters),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  })
}

export function useCharacter(id: number | string | undefined) {
  return useQuery({
    queryKey: ['character', id],
    queryFn: () => fetchCharacterById(id as number | string),
    enabled: id !== undefined,
    staleTime: 60_000,
  })
}

export function useCharactersByIds(ids: number[]) {
  return useQuery({
    queryKey: ['characters-batch', ids],
    queryFn: () => fetchCharactersByIds(ids),
    enabled: ids.length > 0,
    staleTime: 60_000,
  })
}

export function useEpisodes(urls: string[]) {
  return useQuery({
    queryKey: ['episodes', urls],
    queryFn: () => fetchEpisodesByUrls(urls),
    enabled: urls.length > 0,
    staleTime: 5 * 60_000,
  })
}
