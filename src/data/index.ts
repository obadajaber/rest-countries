import type { Country } from '../types/country'

export async function getCountries(): Promise<Country[]> {
  const response = await fetch('http://localhost:3000/countries')

  if (!response.ok) {
    throw new Error('Failed to fetch countries')
  }

  return response.json()
}