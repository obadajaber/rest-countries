import ArrowDownIcon from "../icons/ArrowDownIcon";
import { useState } from "react";

type Props = {
  value: string;
  onChange: (region: string) => void;
};

const regions = ["Africa", "America", "Asia", "Europe", "Oceania"];

export default function RegionFilter({ value, onChange }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-48">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between rounded-md bg-white px-6 py-5 text-sm text-light-text shadow-sm dark:bg-dark-elements dark:text-white"
        aria-expanded={isOpen}
      >
        <span>{value || "Filter by Region"}</span>

        <span className={`transition-transform ${isOpen ? "rotate-180" : ""}`}>
          <ArrowDownIcon />
        </span>
      </button>

      {isOpen && (
        <ul className="absolute top-full z-10 mt-1 w-full rounded-md bg-white py-2 text-sm text-light-text shadow-md dark:bg-dark-elements dark:text-white">
          {regions.map((region) => (
            <li key={region}>
              <button
                type="button"
                onClick={() => {
                  onChange(region);
                  setIsOpen(false);
                }}
                className="w-full px-6 py-2 text-left hover:bg-light-bg dark:hover:bg-dark-bg"
              >
                {region}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
