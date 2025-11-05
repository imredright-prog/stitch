import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import PageTitle from './components/PageTitle';
import ActionButtons from './components/ActionButtons';
import GeneralInfoCard from './components/GeneralInfoCard';
import DefectInfoCard from './components/DefectInfoCard';
import VisualEvidenceCard from './components/VisualEvidenceCard';

function App() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-row group/design-root overflow-x-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-8 bg-background-light">
          <div className="mx-auto max-w-7xl">
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                <SearchBar />
                <button className="flex items-center justify-center gap-2 rounded-md h-11 px-6 text-sm font-semibold bg-primary text-white hover:bg-primary/90 w-full sm:w-auto">
                  <span>Search</span>
                </button>
              </div>
              <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                <PageTitle />
                <ActionButtons />
              </div>
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-1 flex flex-col gap-6">
                <GeneralInfoCard />
                <DefectInfoCard />
              </div>
              <div className="xl:col-span-2 flex flex-col gap-6">
                <VisualEvidenceCard />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
