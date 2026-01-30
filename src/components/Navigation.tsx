interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

function Navigation({ currentPage, onNavigate }: NavigationProps) {
  return (
    <nav className="bg-slate-800 text-white shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold">QA Testing Hub</div>
          <ul className="flex space-x-6">
            <li>
              <button
                id="nav-dashboard"
                data-testid="nav-dashboard"
                onClick={() => onNavigate('dashboard')}
                className={`hover:text-blue-300 transition-colors ${
                  currentPage === 'dashboard' ? 'text-blue-400 font-semibold' : ''
                }`}
              >
                Dashboard
              </button>
            </li>
            <li>
              <button
                id="nav-forms"
                data-testid="nav-forms"
                onClick={() => onNavigate('forms')}
                className={`hover:text-blue-300 transition-colors ${
                  currentPage === 'forms' ? 'text-blue-400 font-semibold' : ''
                }`}
              >
                Forms
              </button>
            </li>
            <li>
              <button
                id="nav-interactive"
                data-testid="nav-interactive"
                onClick={() => onNavigate('interactive')}
                className={`hover:text-blue-300 transition-colors ${
                  currentPage === 'interactive' ? 'text-blue-400 font-semibold' : ''
                }`}
              >
                Interactive
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
