import { useDispatch } from 'react-redux';
import ServiceLogForm from './components/ServicePage/ServiceLogForm';
import ServiceLogList from './components/ServicePage/ServiceLogList';
import { clearDraft } from './store/serviceLogsSlice';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';

function App() {
  const dispatch = useDispatch();

  const handleReset = () => {
    dispatch(clearDraft());
    window.localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans text-gray-900">
      {/* AppBar / Header */}
      <header className="bg-blue-600 text-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo area */}
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-2 rounded-lg">
                <LocalHospitalIcon />
              </div>
              <h1 className="text-xl font-bold tracking-tight">
                MediDrive Service Manager
              </h1>
            </div>


            <button 
              onClick={handleReset}
              className="px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              Reset App
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-12">
        
        {/* Section 1: Form */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
              New Service Entry
            </h2>
            <p className="mt-3 text-lg text-gray-500">
              Drafts are auto-saved. Complete the form below to log a service.
            </p>
          </div>
          
          <ServiceLogForm />
        </section>

        {/* Section 2: List */}
        <section className="border-t border-gray-200 pt-10">
           <ServiceLogList />
        </section>

      </main>
    </div>
  );
}

export default App;