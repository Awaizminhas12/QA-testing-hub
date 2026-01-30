function Dashboard() {
  const users = [
    { id: 1, name: 'Alice Johnson', role: 'Admin' },
    { id: 2, name: 'Bob Smith', role: 'Developer' },
    { id: 3, name: 'Carol White', role: 'Tester' },
    { id: 4, name: 'David Brown', role: 'Designer' },
    { id: 5, name: 'Eve Davis', role: 'Manager' },
  ];

  return (
    <div className="container mx-auto px-6 py-8">
      <h1
        id="dashboard-title"
        data-testid="dashboard-title"
        className="text-4xl font-bold text-slate-800 mb-8"
      >
        Welcome to the QA Testing Dashboard
      </h1>

      <section className="mb-12">
        <h2
          id="users-section-title"
          data-testid="users-section-title"
          className="text-2xl font-semibold text-slate-700 mb-4"
        >
          User Directory
        </h2>
        <div className="border-2 border-slate-300 rounded-lg p-4 bg-white shadow">
          <table
            id="users-table"
            data-testid="users-table"
            className="w-full border-collapse"
          >
            <thead>
              <tr className="bg-slate-100">
                <th
                  id="table-header-id"
                  data-testid="table-header-id"
                  className="border border-slate-300 px-4 py-2 text-left"
                >
                  ID
                </th>
                <th
                  id="table-header-name"
                  data-testid="table-header-name"
                  className="border border-slate-300 px-4 py-2 text-left"
                >
                  Name
                </th>
                <th
                  id="table-header-role"
                  data-testid="table-header-role"
                  className="border border-slate-300 px-4 py-2 text-left"
                >
                  Role
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} id={`user-row-${user.id}`} data-testid={`user-row-${user.id}`}>
                  <td
                    id={`user-id-${user.id}`}
                    data-testid={`user-id-${user.id}`}
                    className="border border-slate-300 px-4 py-2"
                  >
                    {user.id}
                  </td>
                  <td
                    id={`user-name-${user.id}`}
                    data-testid={`user-name-${user.id}`}
                    className="border border-slate-300 px-4 py-2"
                  >
                    {user.name}
                  </td>
                  <td
                    id={`user-role-${user.id}`}
                    data-testid={`user-role-${user.id}`}
                    className="border border-slate-300 px-4 py-2"
                  >
                    {user.role}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2
          id="external-links-title"
          data-testid="external-links-title"
          className="text-2xl font-semibold text-slate-700 mb-4"
        >
          External Resource Links
        </h2>
        <div className="border-2 border-slate-300 rounded-lg p-6 bg-white shadow">
          <ul className="space-y-3">
            <li>
              <a
                id="link-google"
                data-testid="link-google"
                href="https://www.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                Google Search Engine
              </a>
            </li>
            <li>
              <a
                id="link-github"
                data-testid="link-github"
                href="https://www.github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                GitHub Platform
              </a>
            </li>
            <li>
              <a
                id="link-stackoverflow"
                data-testid="link-stackoverflow"
                href="https://stackoverflow.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                Stack Overflow Community
              </a>
            </li>
            <li>
              <a
                id="link-mdn"
                data-testid="link-mdn"
                href="https://developer.mozilla.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline"
              >
                MDN Web Docs
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
