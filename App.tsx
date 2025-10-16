
import React, { useState } from 'react';
import ImageUploader from './components/ImageUploader';
import Spinner from './components/Spinner';
import { generateHugImage } from './services/geminiService';
import { ImageFile } from './types';

const HeartIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
    </svg>
);


const App: React.FC = () => {
  const [imageOne, setImageOne] = useState<ImageFile | null>(null);
  const [imageTwo, setImageTwo] = useState<ImageFile | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const handleHugify = async () => {
    if (!imageOne || !imageTwo) {
      setError("Please upload two images to begin.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const resultBase64 = await generateHugImage(imageOne, imageTwo);
      setGeneratedImage(`data:image/png;base64,${resultBase64}`);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans text-gray-800 dark:text-gray-200">
      <main className="w-full max-w-6xl mx-auto">
        <header className="text-center mb-8">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-transparent bg-clip-text pb-2">
                Hugify
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mt-2">
                Let AI bring your photos together in a warm embrace.
            </p>
        </header>

        <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-3xl shadow-lg border border-gray-200 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-start">
                <ImageUploader onImageUpload={setImageOne} id="uploader1" title="Person One" />
                <ImageUploader onImageUpload={setImageTwo} id="uploader2" title="Person Two" />
            </div>

            <div className="text-center mt-8">
                <button
                    onClick={handleHugify}
                    disabled={!imageOne || !imageTwo || isLoading}
                    className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-pink-500 to-red-500 text-white font-bold text-xl py-4 px-8 rounded-full shadow-lg transition-transform transform hover:scale-105 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed disabled:scale-100"
                >
                    {isLoading ? <Spinner /> : <HeartIcon className="h-6 w-6" />}
                    <span>{isLoading ? 'Hugifying...' : 'Hugify!'}</span>
                </button>
            </div>
        </div>

        {(isLoading || error || generatedImage) && (
          <section className="mt-8 text-center">
            <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-4">Your Creation</h2>
             <div className="w-full max-w-2xl mx-auto bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 min-h-[20rem] flex items-center justify-center">
                {isLoading && (
                    <div className="flex flex-col items-center gap-4 text-gray-500">
                        <svg className="animate-spin h-12 w-12 text-pink-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <p className="text-lg">Generating your hug... This might take a moment.</p>
                    </div>
                )}
                {error && <p className="text-red-500 text-lg">{error}</p>}
                {generatedImage && (
                    <img src={generatedImage} alt="Generated hug" className="rounded-xl w-full h-full object-contain" />
                )}
             </div>
          </section>
        )}
      </main>
    </div>
  );
};

export default App;
