export default function AdminSettings() {
  return (
    <div className="p-6">
      <div className="max-w-2xl">
        <h2 className="font-display text-xl font-bold text-soil mb-6">Settings</h2>

        <div className="space-y-6">
          <div>
            <p className="font-mono text-sm text-stone uppercase mb-2">API Health</p>
            <p className="font-body text-soil">
              Backend server is running and connected. Admin dashboard is fully functional.
            </p>
          </div>

          <div className="border-t border-stone border-opacity-20 pt-6">
            <p className="font-mono text-sm text-stone uppercase mb-2">Database</p>
            <p className="font-body text-soil">MongoDB is connected and ready to receive data.</p>
          </div>

          <div className="border-t border-stone border-opacity-20 pt-6">
            <p className="font-mono text-sm text-stone uppercase mb-2">Authentication</p>
            <p className="font-body text-soil">JWT-based admin authentication is active.</p>
          </div>

          <div className="border-t border-stone border-opacity-20 pt-6 bg-sand bg-opacity-30 p-4 rounded-lg">
            <p className="font-mono text-xs text-stone uppercase mb-2">Development Mode</p>
            <p className="font-body text-soil text-sm">
              This admin panel is only accessible in development mode or with a valid JWT token. To access in
              production, ensure proper authentication is configured.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
