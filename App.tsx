import React, { useState, useCallback } from 'react';
import { AnalysisState } from './types';
import { analyzeFoodImage } from './services/geminiService';
import Uploader from './components/Uploader';
import AnalysisResult from './components/AnalysisResult';
import Modal from './components/Modal';
import LandingPage from './components/LandingPage';
import { Leaf, Info, Camera, Brain, FileText, LogOut } from './components/Icons';

const App: React.FC = () => {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // App State
  const [state, setState] = useState<AnalysisState>({
    isLoading: false,
    error: null,
    result: null,
    imagePreviewUrl: null
  });

  const [activeModal, setActiveModal] = useState<'how' | 'about' | null>(null);

  const handleImageSelected = useCallback(async (base64: string, mimeType: string) => {
    setState(prev => ({ 
      ...prev, 
      isLoading: true, 
      error: null, 
      result: null,
      imagePreviewUrl: base64
    }));

    try {
      const result = await analyzeFoodImage(base64, mimeType);
      setState(prev => ({ ...prev, isLoading: false, result }));
    } catch (error: any) {
      setState(prev => ({ 
        ...prev, 
        isLoading: false, 
        error: error.message || 'Something went wrong.' 
      }));
    }
  }, []);

  const handleReset = () => {
    setState({
      isLoading: false,
      error: null,
      result: null,
      imagePreviewUrl: null
    });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    handleReset();
  };

  // If not authenticated, show Landing Page
  if (!isAuthenticated) {
    return <LandingPage onLogin={() => setIsAuthenticated(true)} />;
  }

  // Main App Interface
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 pb-20 animate-fade-in">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
            <div className="bg-green-600 p-1.5 rounded-lg">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">FreshCheck<span className="text-green-600">AI</span></span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button onClick={() => setActiveModal('how')} className="hover:text-green-600 transition-colors">How it works</button>
            <button onClick={() => setActiveModal('about')} className="hover:text-green-600 transition-colors">About</button>
            <div className="h-4 w-px bg-slate-300 mx-2"></div>
            <button onClick={handleLogout} className="flex items-center gap-2 text-slate-500 hover:text-red-600 transition-colors">
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-10">
        
        {/* Error Message */}
        {state.error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 flex items-center justify-center gap-2 max-w-2xl mx-auto">
            <Info className="w-5 h-5" />
            {state.error}
          </div>
        )}

        {/* Initial State / Hero */}
        {!state.result && !state.isLoading && (
          <div className="text-center mb-12 space-y-4">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Is your food <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-500">Fresh?</span>
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Upload a photo of any fruit, vegetable, or dish. Our advanced AI will instantly analyze its freshness, quality, and nutritional value.
            </p>
          </div>
        )}

        {/* Content Area */}
        <div className="flex flex-col items-center">
          
          {/* Image Preview during Loading or Results */}
          {state.imagePreviewUrl && (state.isLoading || state.result) && (
            <div className="mb-8 relative group">
              <img 
                src={state.imagePreviewUrl} 
                alt="Uploaded food" 
                className="h-64 md:h-80 object-cover rounded-3xl shadow-xl border-4 border-white transform transition-transform group-hover:scale-[1.01]" 
              />
              {state.result && (
                 <button 
                  onClick={handleReset}
                  className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg hover:bg-slate-800 transition-all hover:scale-105"
                 >
                   Analyze Another
                 </button>
              )}
            </div>
          )}

          {/* Uploader (only show if no result) */}
          {!state.result && (
            <Uploader 
              onImageSelected={handleImageSelected} 
              isLoading={state.isLoading} 
            />
          )}

          {/* Results View */}
          {state.result && (
            <AnalysisResult data={state.result} />
          )}

        </div>
      </main>

      {/* Footer */}
      {!state.result && (
        <footer className="mt-20 text-center text-slate-400 text-sm pb-8">
          <p>© 2024 FreshCheck AI. Powered by Gemini 3.0 Vision.</p>
        </footer>
      )}

      {/* Modals */}
      <Modal 
        isOpen={activeModal === 'how'} 
        onClose={() => setActiveModal(null)}
        title="How it Works"
      >
        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 text-lg mb-1">1. Snap or Upload</h4>
              <p className="text-slate-600 leading-relaxed">Take a clear photo of your food item (fruit, vegetable, meal) or select an existing image from your gallery.</p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 text-lg mb-1">2. AI Analysis</h4>
              <p className="text-slate-600 leading-relaxed">Our Gemini 3.0-powered model analyzes visual cues like skin texture, discoloration, firmness indicators, and ripeness levels.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-800 text-lg mb-1">3. Get Insights</h4>
              <p className="text-slate-600 leading-relaxed">Receive an instant freshness verdict, storage tips to extend shelf life, and key nutritional highlights.</p>
            </div>
          </div>
        </div>
      </Modal>

      <Modal 
        isOpen={activeModal === 'about'} 
        onClose={() => setActiveModal(null)}
        title="About FreshCheck AI"
      >
        <div className="space-y-4 text-slate-600 leading-relaxed">
          <p>
            <strong className="text-slate-800">FreshCheck AI</strong> is an intelligent food quality assistant designed to help you reduce food waste and make safer eating decisions.
          </p>
          <p>
            By leveraging state-of-the-art computer vision and the <strong className="text-slate-800">Gemini 3.0 Flash</strong> model, we can identify thousands of food items and assess their condition with remarkable accuracy.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mt-6">
            <h4 className="font-semibold text-amber-800 mb-2 flex items-center gap-2">
              <Info className="w-4 h-4" /> Disclaimer
            </h4>
            <p className="text-sm text-amber-700">
              This tool is for informational purposes only. AI analysis is based on visual data and cannot detect internal spoilage, pathogens, or smell. Always use your best judgment and senses before consuming food that seems questionable.
            </p>
          </div>
        </div>
      </Modal>

    </div>
  );
};

export default App;