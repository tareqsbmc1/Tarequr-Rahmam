import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Loader2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { analyzeImage } from '../lib/gemini';

export function ImageAnalyzer() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
      setAnalysisResult(null); // Reset previous analysis
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = async () => {
    if (!imagePreview) return;
    
    setIsAnalyzing(true);
    try {
      // Extract base64 data and mime type from data URL
      const matches = imagePreview.match(/^data:(.+);base64,(.+)$/);
      if (!matches || matches.length !== 3) {
        throw new Error('Invalid image format');
      }
      
      const mimeType = matches[1];
      const base64Data = matches[2];
      
      const result = await analyzeImage(base64Data, mimeType);
      setAnalysisResult(result);
    } catch (error) {
      console.error("Analysis error:", error);
      setAnalysisResult("Sorry, I couldn't analyze this image right now. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section id="ai-critique" className="py-24 bg-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-green/20 to-transparent" />
      
      <div className="max-w-5xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 text-brand-green text-sm font-medium mb-6">
            <Sparkles size={16} />
            <span>AI Design Critique</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Get an AI Perspective</h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Upload a design, photo, or video frame. My custom-tuned AI will analyze its composition, color grading, and aesthetic quality.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Upload Area */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#111] border border-white/5 rounded-3xl p-8"
          >
            <input 
              type="file" 
              accept="image/*" 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleImageUpload}
            />
            
            {imagePreview ? (
              <div className="space-y-6">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/10 group">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-sm font-medium hover:bg-white/20 transition-colors"
                    >
                      Change Image
                    </button>
                  </div>
                </div>
                
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                  className="w-full py-4 bg-brand-green text-black font-medium rounded-xl hover:bg-green-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles size={20} />
                      Analyze Design
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="aspect-video border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center gap-4 cursor-pointer hover:border-brand-green/50 hover:bg-brand-green/5 transition-all group"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-green/10 transition-colors">
                  <Upload size={24} className="text-gray-400 group-hover:text-brand-green transition-colors" />
                </div>
                <div className="text-center">
                  <p className="font-medium text-white mb-1">Click to upload image</p>
                  <p className="text-sm text-gray-500">JPG, PNG or WebP (max 5MB)</p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Results Area */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#111] border border-white/5 rounded-3xl p-8 min-h-[400px] flex flex-col"
          >
            <h3 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
              <ImageIcon size={20} className="text-brand-green" />
              Analysis Result
            </h3>
            
            <div className="flex-1">
              {isAnalyzing ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 gap-4">
                  <Loader2 size={32} className="animate-spin text-brand-green" />
                  <p>AI is analyzing your image...</p>
                </div>
              ) : analysisResult ? (
                <div className="prose prose-invert prose-p:text-gray-400 prose-p:leading-relaxed max-w-none">
                  {analysisResult.split('\n').map((paragraph, idx) => (
                    paragraph.trim() && <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-500 gap-4 opacity-50">
                  <Sparkles size={48} strokeWidth={1} />
                  <p className="text-center max-w-xs">Upload an image and click analyze to see the AI critique here.</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
