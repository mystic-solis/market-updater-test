import { useState } from 'react';
import { check } from '@tauri-apps/plugin-updater';

const CURRENT_VERSION = '0.1.0';

function App() {
  const [updateStatus, setUpdateStatus] = useState<string>('idle');
  const [versionInfo, setVersionInfo] = useState<string>('');

  const checkForUpdates = async () => {
    setUpdateStatus('checking');
    try {
      const update = await check();
      if (update) {
        setUpdateStatus('available');
        setVersionInfo(`Version ${update.version} available!`);
        if (window.confirm(`Update ${update.version} available. Install now?`)) {
          let downloaded = 0;
          let contentLength = 0;
          await update.downloadAndInstall((event) => {
            switch (event.event) {
              case 'Started':
                contentLength = event.data.contentLength || 0;
                break;
              case 'Progress':
                downloaded += event.data.chunkLength;
                setVersionInfo(`Downloaded ${Math.round((downloaded / contentLength) * 100)}%`);
                break;
              case 'Finished':
                setVersionInfo('Installing...');
                break;
            }
          });
          alert('Update installed. Restart the app.');
          setUpdateStatus('idle');
        }
      } else {
        setUpdateStatus('none');
        setVersionInfo('No updates available');
      }
    } catch (error) {
      setUpdateStatus('error');
      setVersionInfo(`Error: ${error}`);
    }
  };

  return (
    <div style={{
      fontFamily: 'system-ui, sans-serif',
      padding: '40px',
      textAlign: 'center',
      background: '#f5f7fa',
      minHeight: '100vh',
      boxSizing: 'border-box'
    }}>
      <h1>🔄 Updater Test</h1>
      <p style={{ fontSize: '18px', color: '#666' }}>
        Current version: <strong>{CURRENT_VERSION}</strong>
      </p>
      <button
        onClick={checkForUpdates}
        disabled={updateStatus === 'checking'}
        style={{
          padding: '12px 24px',
          fontSize: '16px',
          background: '#3b82f6',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          cursor: updateStatus === 'checking' ? 'not-allowed' : 'pointer',
          opacity: updateStatus === 'checking' ? 0.7 : 1
        }}
      >
        {updateStatus === 'checking' ? 'Checking...' : 'Check for Updates'}
      </button>
      {versionInfo && (
        <p style={{
          marginTop: '20px',
          padding: '12px',
          borderRadius: '8px',
          background: updateStatus === 'available' ? '#fef3c7' :
                      updateStatus === 'none' ? '#dcfce7' :
                      updateStatus === 'error' ? '#fee2e2' : '#f1f5f9'
        }}>
          {versionInfo}
        </p>
      )}
    </div>
  );
}

export default App;
