
import type { Country } from '../types/country'

type Props = {
  country: Country
}

export default function CountryCard({ country }: Props) {
  return (
    <article className="overflow-hidden rounded-md bg-white shadow-md">
      <img
        src={country.flags.svg}
        alt={`Flag of ${country.name}`}
        className="h-40 w-full object-cover"
      />

      <div className="px-6 py-6">
        <h2 className="mb-4 text-lg font-extrabold text-light-text">
          {country.name}
        </h2>

        <div className="space-y-2 text-sm text-light-text">
          <p>
            <span className="font-semibold">Population:</span>{' '}
            {country.population.toLocaleString()}
          </p>

          <p>
            <span className="font-semibold">Region:</span>{' '}
            {country.region}
          </p>

          <p>
            <span className="font-semibold">Capital:</span>{' '}
            {country.capital || 'N/A'}
          </p>
        </div>
      </div>
    </article>
  )
}
