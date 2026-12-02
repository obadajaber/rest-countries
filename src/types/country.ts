export interface Currency {
  code: string
  name: string
  symbol: string
}

export interface Language {
  iso639_1?: string
  iso639_2: string
  name: string
  nativeName?: string
}

export interface Country {
  name: string
  nativeName: string
  capital?: string
  region: string
  subregion: string
  population: number
  topLevelDomain: string[]
  currencies?: Currency[]
  languages: Language[]
  borders?: string[]
  alpha3Code: string
  flags: {
    svg: string
    png: string
  }
}