
import React, { useState, useMemo } from 'react';
import { 
  ClipboardCopy, 
  Check, 
  Trash2, 
  Stethoscope, 
  Send, 
  Sparkles,
  RefreshCw,
  Share2,
  Wand2,
  Loader2,
  Zap,
  Target
} from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { OutreachData } from './types.ts';

type MessageStyle = 'professional' | 'creative' | 'direct';

export const App: React.FC = () => {
  const [formData, setFormData] = useState<OutreachData>({
    dentistName: '',
    clinicName: '',
    website1: '',
    website2: '',
  });

  const [aiGeneratedMessage, setAiGeneratedMessage] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState<MessageStyle>('professional');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateImprovedMessage = async () => {
    if (!formData.dentistName && !formData.clinicName) return;
    
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const stylePrompts = {
        professional: "Highly professional, formal, focuses on ROI, building trust, and clinic reputation in the medical field.",
        creative: "Modern, engaging, storytelling approach, focusing on the visual patient journey and digital presence.",
        direct: "Short, punchy, gets straight to the point (WhatsApp booking & SEO)."
      };

      const customEnding = `
1️⃣ باش تاخذو فكرة واضحة على الخدمة، هادي نماذج حقيقية:
🔗 ${formData.website1 || '[رابط 1]'}
🔗 ${formData.website2 || '[رابط 2]'}

إلى بان ليكم هاد الحل مزيان، نقدر نشرح ليكم كلشي ببساطة وفوقت قصير.`;

      const prompt = `Act as an expert Moroccan medical marketing consultant. Write a high-conversion cold outreach message for WhatsApp.
      
      Lead Context:
      - Dentist Name (French): ${formData.dentistName}
      - Clinic Name (French): ${formData.clinicName}
      
      Sender Context:
      - Name: Abdelrahim
      - Profession: Web designer specialized in medical clinics.
      
      Style Instruction: ${stylePrompts[selectedStyle]}
      
      Language: Natural professional Arabic (Darija/Arabic mix) used in Moroccan professional medical contexts.
      
      Requirements for ${selectedStyle} style:
      1. Automatically translate/transliterate the French dentist and clinic names into professional Arabic.
      2. Start with a warm professional greeting "السلام عليكم دكتور [Nom]".
      3. For "professional" and "creative" styles, you MUST finish the message EXACTLY with this structure (keeping the meaning and formatting):
      "${customEnding}"
      4. For "direct" style, keep it shorter but include the links.
      5. Use relevant medical/growth emojis naturally.
      6. Return ONLY the final message text without any prefix or quotes.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt
      });

      setAiGeneratedMessage(response.text || '');
    } catch (error) {
      console.error("AI Generation error:", error);
      setAiGeneratedMessage(`السلام عليكم دكتور ${formData.dentistName}، معكم عبد الرحيم. لقد صممت نماذج لمواقع طبية لـ ${formData.clinicName}. يمكنك رؤيتها هنا: ${formData.website1}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = async () => {
    const textToCopy = aiGeneratedMessage || "";
    if (!textToCopy) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      {/* Header */}
      <div className="max-w-4xl w-full text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-2xl shadow-lg mb-4">
          <Stethoscope className="text-white w-8 h-8" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
          Dentist Outreach <span className="text-blue-600">Premium</span>
        </h1>
        <p className="mt-3 text-lg text-slate-500 max-w-2xl mx-auto">
          Générez des messages de prospection percutants avec une structure de clôture optimisée pour le marché marocain.
        </p>
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left Side: Input & Settings */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 flex flex-col gap-6">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-6">
              <Target className="w-5 h-5 text-blue-500" />
              Configuration du Message
            </h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1 ml-1">Nom du Dentiste (FR)</label>
                  <input
                    type="text"
                    name="dentistName"
                    value={formData.dentistName}
                    onChange={handleInputChange}
                    placeholder="Ex: Dr. Karimi"
                    className="block w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1 ml-1">Nom de la Clinique (FR)</label>
                  <input
                    type="text"
                    name="clinicName"
                    value={formData.clinicName}
                    onChange={handleInputChange}
                    placeholder="Ex: Dental Center Casa"
                    className="block w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1 ml-1">Lien Portfolio 1</label>
                  <input
                    type="url"
                    name="website1"
                    value={formData.website1}
                    onChange={handleInputChange}
                    placeholder="https://..."
                    className="block w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1 ml-1">Lien Portfolio 2</label>
                  <input
                    type="url"
                    name="website2"
                    value={formData.website2}
                    onChange={handleInputChange}
                    placeholder="https://..."
                    className="block w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-3 ml-1">Style de Rédaction AI</label>
            <div className="grid grid-cols-3 gap-2">
              {(['professional', 'creative', 'direct'] as MessageStyle[]).map((style) => (
                <button
                  key={style}
                  onClick={() => setSelectedStyle(style)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold border transition-all ${
                    selectedStyle === style 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                    : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300'
                  }`}
                >
                  {style === 'professional' ? 'Professionnel' : style === 'creative' ? 'Créatif' : 'Direct'}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={generateImprovedMessage}
            disabled={isGenerating || (!formData.dentistName && !formData.clinicName)}
            className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-4 rounded-xl font-bold hover:bg-black transition-all shadow-xl disabled:opacity-50 transform active:scale-[0.98]"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Optimisation en cours...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5 text-yellow-400" />
                Générer & Améliorer
              </>
            )}
          </button>

          <div className="bg-blue-50 rounded-2xl p-4 flex items-center gap-3 border border-blue-100">
            <Zap className="w-5 h-5 text-blue-600" />
            <p className="text-xs text-blue-800 font-medium">
              Structure de clôture mise à jour selon vos directives pour plus de clarté.
            </p>
          </div>
        </div>

        {/* Right Side: Smart Preview */}
        <div className="lg:sticky lg:top-8 flex flex-col h-full">
          <div className="bg-white rounded-3xl shadow-2xl shadow-blue-100 border border-slate-100 overflow-hidden flex flex-col h-full min-h-[580px]">
            {/* Toolbar */}
            <div className="bg-slate-50 border-b border-slate-100 px-8 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Aperçu du Message Final</span>
              </div>
              <button 
                onClick={copyToClipboard}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm ${
                  copied 
                  ? 'bg-green-500 text-white' 
                  : 'bg-white text-slate-700 border border-slate-200 hover:shadow-md active:scale-95'
                }`}
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <ClipboardCopy className="w-3.5 h-3.5" />}
                {copied ? 'Copié !' : 'Copier'}
              </button>
            </div>

            {/* Message Display */}
            <div className="p-8 flex-grow relative overflow-y-auto max-h-[420px]">
              {isGenerating && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex items-center justify-center">
                   <div className="flex flex-col items-center gap-4">
                      <div className="relative">
                        <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
                        <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" />
                      </div>
                      <p className="text-sm font-bold text-slate-500 animate-pulse tracking-wide">Rédaction en cours...</p>
                   </div>
                </div>
              )}
              
              {!aiGeneratedMessage && !isGenerating && (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-30 select-none">
                  <Wand2 className="w-16 h-16 mb-4" />
                  <p className="font-bold text-slate-400">Cliquez sur Générer pour voir le résultat</p>
                </div>
              )}

              {aiGeneratedMessage && (
                <div 
                  className="arabic-text bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-inner whitespace-pre-wrap leading-[1.8] text-xl text-slate-800 text-right animate-in fade-in slide-in-from-bottom-2 duration-500" 
                  dir="rtl"
                >
                  {aiGeneratedMessage}
                </div>
              )}
            </div>

            {/* Action Area */}
            <div className="p-8 bg-slate-50 border-t border-slate-100 flex flex-col gap-3">
               <button 
                onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(aiGeneratedMessage)}`, '_blank')}
                disabled={!aiGeneratedMessage}
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] text-white px-6 py-4 rounded-xl font-bold hover:bg-[#128C7E] transition-all shadow-lg disabled:opacity-50 transform active:scale-[0.98]"
              >
                <Send className="w-5 h-5" />
                Envoyer sur WhatsApp
              </button>
              
              <div className="flex gap-2">
                <button 
                  onClick={() => setAiGeneratedMessage('')}
                  className="flex-1 flex items-center justify-center gap-2 bg-white text-slate-400 border border-slate-200 py-3 rounded-xl font-bold hover:text-red-500 hover:border-red-100 transition-all text-sm"
                >
                  <Trash2 className="w-4 h-4" />
                  Effacer
                </button>
                <button 
                  onClick={generateImprovedMessage}
                  disabled={!aiGeneratedMessage || isGenerating}
                  className="flex-1 flex items-center justify-center gap-2 bg-white text-blue-600 border border-blue-100 py-3 rounded-xl font-bold hover:bg-blue-50 transition-all text-sm"
                >
                  <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
                  Régénérer
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
