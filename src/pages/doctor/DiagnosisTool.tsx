import React, { useState } from 'react';
import Layout from '../../components/Layout';
import { Brain, Search, AlertTriangle, CheckCircle } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface DiagnosisResult {
  primaryDiagnosis: string;
  confidence: number;
  recommendations: string[];
  followUp: string;
}

const DiagnosisTool: React.FC = () => {
  const { token } = useAuth();
  const [symptoms, setSymptoms] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [patientGender, setPatientGender] = useState('');
  const [diagnosisResult, setDiagnosisResult] = useState<DiagnosisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleDiagnosis = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalyzing(true);

    try {
      const response = await fetch('http://localhost:3001/api/doctors/diagnosis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          symptoms,
          patientAge: parseInt(patientAge),
          patientGender
        })
      });

      const data = await response.json();
      setDiagnosisResult(data.diagnosis);
    } catch (error) {
      console.error('Error getting diagnosis:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetForm = () => {
    setSymptoms('');
    setPatientAge('');
    setPatientGender('');
    setDiagnosisResult(null);
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-green-600';
    if (confidence >= 0.6) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getConfidenceIcon = (confidence: number) => {
    if (confidence >= 0.8) return <CheckCircle className="h-5 w-5 text-green-600" />;
    if (confidence >= 0.6) return <AlertTriangle className="h-5 w-5 text-yellow-600" />;
    return <AlertTriangle className="h-5 w-5 text-red-600" />;
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Diagnosis Tool</h1>
          <p className="text-gray-600">Get AI-powered diagnostic suggestions based on symptoms</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <Brain className="h-6 w-6 text-purple-600" />
              <h2 className="text-lg font-semibold text-gray-900">Symptom Analysis</h2>
            </div>

            <form onSubmit={handleDiagnosis} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Patient Symptoms
                </label>
                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  rows={4}
                  placeholder="Describe the patient's symptoms in detail..."
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Patient Age
                  </label>
                  <input
                    type="number"
                    value={patientAge}
                    onChange={(e) => setPatientAge(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    min="1"
                    max="120"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Patient Gender
                  </label>
                  <select
                    value={patientGender}
                    onChange={(e) => setPatientGender(e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    required
                  >
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  disabled={isAnalyzing}
                  className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <Search className="h-4 w-4" />
                  <span>{isAnalyzing ? 'Analyzing...' : 'Analyze Symptoms'}</span>
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-4 py-2 text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>

          {/* Results */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Diagnosis Results</h2>

            {isAnalyzing && (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Analyzing symptoms...</p>
              </div>
            )}

            {diagnosisResult && !isAnalyzing && (
              <div className="space-y-6">
                {/* Primary Diagnosis */}
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-4 rounded-lg border border-purple-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">Primary Diagnosis</h3>
                    <div className="flex items-center space-x-1">
                      {getConfidenceIcon(diagnosisResult.confidence)}
                      <span className={`text-sm font-medium ${getConfidenceColor(diagnosisResult.confidence)}`}>
                        {Math.round(diagnosisResult.confidence * 100)}% confidence
                      </span>
                    </div>
                  </div>
                  <p className="text-lg font-medium text-purple-900">{diagnosisResult.primaryDiagnosis}</p>
                </div>

                {/* Recommendations */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Recommendations</h3>
                  <div className="space-y-2">
                    {diagnosisResult.recommendations.map((recommendation, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-700">{recommendation}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Follow-up */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="font-semibold text-yellow-900 mb-2">Follow-up Instructions</h3>
                  <p className="text-sm text-yellow-800">{diagnosisResult.followUp}</p>
                </div>

                {/* Disclaimer */}
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="text-sm text-red-800">
                    <strong>Important:</strong> This AI diagnosis tool provides suggestions only. 
                    Always use your clinical judgment and consider additional tests when making final diagnoses.
                  </p>
                </div>
              </div>
            )}

            {!diagnosisResult && !isAnalyzing && (
              <div className="text-center py-12">
                <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Enter symptoms to get AI diagnosis suggestions</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DiagnosisTool;