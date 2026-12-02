import SearchIcon from "../icons/SearchIcon";
type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div className="flex w-full items-center gap-6 rounded-md bg-white px-8 py-5 shadow-sm dark:bg-dark-elements">
      <SearchIcon />
      <input
        type="text"
        placeholder="Search for a country..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full bg-transparent text-sm text-light-text outline-none placeholder:text-light-input dark:text-white dark:placeholder:text-white"
      />
    </div>
  );
}
