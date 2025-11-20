import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Sparkles, RefreshCw, Quote as QuoteIcon } from 'lucide-react';
import { LoadingState } from '../types';

export const WisdomCorner: React.FC = () => {
  const [wisdom, setWisdom] = useState<string | null>(null);
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);

  const fetchWisdom = async () => {
    setStatus(LoadingState.LOADING);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: 'Generate a short, comforting, and profound spiritual quote or brief thought suitable for a senior citizen living in a devotional community in Pune, India. It should be inspired by Indian spirituality (Vedas, Upanishads, Gita, or Sant Tukaram/Dnyaneshwar since it is Pune). Keep it under 50 words. Do not include citations like "Chapter X Verse Y" just the wisdom.',
        config: {
            systemInstruction: "You are a gentle, wise spiritual companion for elders."
        }
      });

      setWisdom(response.text || "Peace comes from within. Do not seek it without.");
      setStatus(LoadingState.SUCCESS);
    } catch (error) {
      console.error("Error fetching wisdom:", error);
      setWisdom("The peace of the self is the greatest sanctuary.");
      setStatus(LoadingState.ERROR);
    }
  };

  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border-t-4 border-saffron-500">
        <div className="p-8 sm:p-12 text-center">
          <div className="flex justify-center mb-6">
            <Sparkles className="h-12 w-12 text-saffron-400" />
          </div>
          
          <h2 className="text-3xl font-serif font-bold text-stone-800 mb-4">
            Wisdom Corner
          </h2>
          <p className="text-stone-600 mb-8">
            Take a moment to reflect on a thought generated just for you today.
          </p>

          {status === LoadingState.IDLE && (
            <div className="py-8">
              <p className="text-lg text-stone-500 italic mb-8">
                "Click below to receive a spiritual thought for your day."
              </p>
            </div>
          )}

          {status === LoadingState.LOADING && (
            <div className="py-12 flex justify-center">
              <RefreshCw className="animate-spin h-8 w-8 text-saffron-600" />
            </div>
          )}

          {(status === LoadingState.SUCCESS || status === LoadingState.ERROR) && wisdom && (
            <div className="relative py-6 px-4 bg-saffron-50 rounded-lg mb-8 mx-auto max-w-2xl">
              <QuoteIcon className="absolute top-4 left-4 h-6 w-6 text-saffron-200 transform -scale-x-100" />
              <p className="text-xl sm:text-2xl font-serif text-stone-800 italic leading-relaxed px-8">
                {wisdom}
              </p>
              <QuoteIcon className="absolute bottom-4 right-4 h-6 w-6 text-saffron-200" />
            </div>
          )}

          <button
            onClick={fetchWisdom}
            disabled={status === LoadingState.LOADING}
            className={`
              inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white 
              ${status === LoadingState.LOADING ? 'bg-stone-400 cursor-not-allowed' : 'bg-saffron-600 hover:bg-saffron-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-saffron-500'}
              transition-colors duration-200
            `}
          >
            {status === LoadingState.IDLE ? 'Receive Wisdom' : 'New Thought'}
            {status !== LoadingState.LOADING && <Sparkles className="ml-2 -mr-1 h-5 w-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};