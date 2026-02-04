import React from 'react';
import { FoodAnalysis, FreshnessLevel } from '../types';
import { CheckCircle, AlertTriangle, XCircle, Leaf, Thermometer, Clock, Info } from './Icons';

interface AnalysisResultProps {
  data: FoodAnalysis;
}

const AnalysisResult: React.FC<AnalysisResultProps> = ({ data }) => {
  const getStatusColor = (level: FreshnessLevel) => {
    switch (level) {
      case FreshnessLevel.FRESH: return 'text-green-600 bg-green-50 border-green-200';
      case FreshnessLevel.OKAY: return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case FreshnessLevel.AVOID: return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (level: FreshnessLevel) => {
    switch (level) {
      case FreshnessLevel.FRESH: return <CheckCircle className="w-12 h-12 text-green-500" />;
      case FreshnessLevel.OKAY: return <AlertTriangle className="w-12 h-12 text-yellow-500" />;
      case FreshnessLevel.AVOID: return <XCircle className="w-12 h-12 text-red-500" />;
      default: return <Info className="w-12 h-12 text-gray-500" />;
    }
  };

  const statusStyle = getStatusColor(data.freshnessLevel);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 animate-fade-in">
      
      {/* Header Verdict */}
      <div className={`p-8 rounded-3xl border-2 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm ${statusStyle}`}>
        <div className="flex items-center gap-6">
          <div className="bg-white p-4 rounded-full shadow-sm">
            {getStatusIcon(data.freshnessLevel)}
          </div>
          <div>
            <h2 className="text-3xl font-bold capitalize tracking-tight">{data.freshnessLevel}</h2>
            <p className="text-lg opacity-90 font-medium">Confidence: {data.confidenceScore}%</p>
          </div>
        </div>
        <div className="text-right hidden md:block">
          <h3 className="text-2xl font-bold text-gray-800">{data.foodName}</h3>
          <p className="text-sm text-gray-600">Detected Item</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Main Analysis Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 mb-4">
            <Info className="w-5 h-5 text-blue-500" />
            <h3 className="font-semibold text-lg text-slate-800">Visual Analysis</h3>
          </div>
          <p className="text-slate-600 mb-6 leading-relaxed">
            {data.reasoning}
          </p>
          
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Key Indicators</h4>
            <div className="flex flex-wrap gap-2">
              {data.visualIndicators.map((indicator, idx) => (
                <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium">
                  {indicator}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Actionable Insights */}
        <div className="space-y-6">
          
          {/* Shelf Life & Storage */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h3 className="font-semibold text-lg text-slate-800 mb-4 flex items-center gap-2">
               <Clock className="w-5 h-5 text-orange-500" /> Shelf Life Estimate
            </h3>
            <p className="text-slate-700 font-medium text-lg">{data.estimatedShelfLife}</p>
            
            <div className="mt-4 pt-4 border-t border-slate-100">
                <h4 className="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                  <Thermometer className="w-4 h-4 text-teal-500" /> Storage Tips
                </h4>
                <p className="text-slate-600 text-sm">{data.storageTips}</p>
            </div>
          </div>

          {/* Nutrition */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100">
            <h3 className="font-semibold text-lg text-emerald-800 mb-3 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-emerald-600" /> Nutritional Highlights
            </h3>
            <ul className="space-y-2">
              {data.nutritionalHighlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2 text-emerald-700 text-sm">
                  <span className="mt-1.5 w-1.5 h-1.5 bg-emerald-400 rounded-full flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AnalysisResult;