import MoonIcon from "../icons/MoonIcon";

export default function Header() {
  return (
    <header className="bg-white shadow-sm dark:bg-dark-elements">
      <div className="mx-auto flex max-w-360 items-center justify-between px-4 py-6 md:px-20">
        <h1 className="text-sm font-extrabold text-light-text md:text-2xl dark:text-white">
          Where in the world?
        </h1>
        <button
          type="button"
          className="flex items-center gap-2 text-xs font-semibold text-light-text md:text-base dark:text-white"
        >
          <MoonIcon />
          Dark Mode
        </button>
      </div>
    </header>
  );
}
