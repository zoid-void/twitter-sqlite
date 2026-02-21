export const Footer = () => {
  return (
    <footer className="p-6 lg:fixed lg:bottom-0 lg:left-0">
      <div className="text-sm text-gray-500">
        Powered by{' '}
        <a
          href="https://sql.js.org/"
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          SQL.js
        </a>
      </div>
    </footer>
  );
};
