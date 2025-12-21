
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Section, SectionHeader, Card } from './Shared';
import { Sparkles, Send, Bot, AlertCircle, MapPin, Navigation } from 'lucide-react';

const AiAssistant: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAsk = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError('');
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: query,
        config: {
          systemInstruction: 'أنت مساعد ريفانس الذكي، خبير في الحلول المالية السعودية. قدم إجابات دقيقة ومختصرة باللغة العربية.',
        }
      });
      setResponse(result.text || '');
    } catch (err) {
      setError('حدث خطأ في الاتصال بالمساعد الذكي.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="ai-assistant">
      <Card>
        <SectionHeader eyebrow="ذكاء اصطناعي" title="مساعد ريفانس الذكي" />
        <div className="flex flex-col gap-4 mt-2">
          {response && (
            <div className="p-4 bg-gray-50 rounded-xl border border-gold/20 text-[13px] leading-7">
              {response}
            </div>
          )}
          <div className="relative">
            <input 
              value={query} 
              onChange={(e) => setQuery(e.target.value)} 
              placeholder="كيف يمكنني تحسين سجلي الائتماني؟"
              className="w-full p-3 rounded-xl border border-gold/30 outline-none focus:border-gold text-[13px]"
            />
            <button onClick={handleAsk} disabled={loading} className="absolute left-2 top-1/2 -translate-y-1/2 bg-brand text-gold p-1.5 rounded-full">
              {loading ? <Sparkles className="animate-spin" size={16} /> : <Send size={16} />}
            </button>
          </div>
          {error && <div className="text-[11px] text-red-500">{error}</div>}
        </div>
      </Card>
    </Section>
  );
};

export default AiAssistant;
