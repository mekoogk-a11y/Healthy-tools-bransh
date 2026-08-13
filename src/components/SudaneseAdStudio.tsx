import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { SudaneseAdScript } from '../types';
import officialLogo from '../assets/images/sanitary_artisan_crest_1786646851871.jpg';
import { speakSudaneseCommercial, playCommercialIntroSound } from '../utils/audioVoiceover';
import {
  Volume2,
  Play,
  Square,
  Sparkles,
  Copy,
  Check,
  Flame,
  Radio,
  Share2,
  Mic,
  MessageSquare,
  Wrench,
  X
} from 'lucide-react';

export const SudaneseAdStudio: React.FC = () => {
  const { sudaneseScripts, isSudaneseModalOpen, setIsSudaneseModalOpen, showToast } = useStore();

  const [selectedScript, setSelectedScript] = useState<SudaneseAdScript>(sudaneseScripts[0]);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [customText, setCustomText] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'presets' | 'custom'>('presets');

  const voiceControllerRef = useRef<{ stop: () => void } | null>(null);

  useEffect(() => {
    return () => {
      if (voiceControllerRef.current) {
        voiceControllerRef.current.stop();
      }
    };
  }, []);

  const handlePlayScript = (scriptText: string) => {
    if (isPlaying) {
      if (voiceControllerRef.current) {
        voiceControllerRef.current.stop();
      }
      setIsPlaying(false);
      return;
    }

    setIsPlaying(true);

    voiceControllerRef.current = speakSudaneseCommercial(
      scriptText,
      () => {
        setIsPlaying(true);
      },
      () => {
        setIsPlaying(false);
      },
      (err) => {
        setIsPlaying(false);
        showToast('info', 'تنبيه', 'يمكنك قراءة النص الإعلاني المميز واستخدامه في حملاتك التسويقية');
      }
    );
  };

  const handleStop = () => {
    if (voiceControllerRef.current) {
      voiceControllerRef.current.stop();
    }
    setIsPlaying(false);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    showToast('success', 'تم نسخ النص الإعلاني بالعامية السودانية!');
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isSudaneseModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div className="relative bg-[#FAF5E8] w-full max-w-3xl rounded-3xl shadow-2xl border-2 border-amber-400 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#8B1E2D] via-[#66101F] to-[#8B1E2D] text-white p-5 flex items-center justify-between border-b border-[#C5A059]/40">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-white p-1 border border-amber-300 flex items-center justify-center shadow-lg shrink-0 overflow-hidden">
              <img
                src={officialLogo}
                alt="شعار شُعبة حرفي الأدوات الصحية"
                className="w-full h-full object-contain mix-blend-multiply"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-amber-400 text-red-950 text-[10px] font-black px-2 py-0.5 rounded-full">
                  إعلان حماسي خاص
                </span>
                <span className="text-xs text-amber-200 font-semibold">اللهجة السودانية الأصيلة</span>
              </div>
              <h2 className="text-base sm:text-lg font-black font-['Cairo',sans-serif] text-white mt-0.5">
                استوديو الإعلان الصوتي الحماسي (بصوت رجل سوداني) 🇸🇩🎙️
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              handleStop();
              setIsSudaneseModalOpen(false);
            }}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Studio Content */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
          {/* Live Audio Visualizer Banner */}
          <div className="bg-gradient-to-r from-red-950 via-[#66101F] to-red-950 rounded-2xl p-5 text-white shadow-inner border border-amber-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-right">
              <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5 mb-1">
                <Radio className="w-4 h-4 text-amber-400 animate-spin" />
                <span>حالة التسجيل الإعلاني:</span>
              </span>
              <h3 className="text-base font-black text-white">
                {isPlaying ? 'جاري البث الصوتي الحماسي...' : 'جاهز للإلقاء الإعلاني'}
              </h3>
              <p className="text-xs text-amber-100/80 mt-1">
                نبرة رجولية، حماسية، مفعمة بالثقة والمصداقية بالعامية السودانية.
              </p>
            </div>

            {/* Visualizer bars */}
            <div className="flex items-center gap-1.5 self-center sm:self-auto bg-black/40 px-4 py-3 rounded-xl border border-amber-400/20">
              {[40, 70, 95, 60, 85, 100, 50, 80, 65, 90, 45, 75].map((height, i) => (
                <div
                  key={i}
                  className={`w-1.5 rounded-full bg-amber-400 transition-all duration-150 ${
                    isPlaying ? 'animate-bounce' : 'opacity-40'
                  }`}
                  style={{
                    height: isPlaying ? `${Math.max(12, Math.round(height * Math.random()))}px` : '10px',
                    animationDelay: `${i * 0.08}s`
                  }}
                />
              ))}
            </div>
          </div>

          {/* Script Selection Tabs */}
          <div className="flex items-center justify-between border-b border-[#C5A059]/30 pb-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('presets')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  activeTab === 'presets'
                    ? 'bg-[#8B1E2D] text-white shadow'
                    : 'bg-white text-[#1E1B18] border border-[#C5A059]/30'
                }`}
              >
                النماذج الإعلانية الجاهزة ({sudaneseScripts.length})
              </button>
              <button
                onClick={() => setActiveTab('custom')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                  activeTab === 'custom'
                    ? 'bg-[#8B1E2D] text-white shadow'
                    : 'bg-white text-[#1E1B18] border border-[#C5A059]/30'
                }`}
              >
                كتابة إعلان وتجربة صوت مخصص
              </button>
            </div>
          </div>

          {activeTab === 'presets' ? (
            <div className="space-y-4">
              {/* Presets Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {sudaneseScripts.map((script) => {
                  const isSelected = selectedScript.id === script.id;
                  return (
                    <button
                      key={script.id}
                      onClick={() => {
                        handleStop();
                        setSelectedScript(script);
                      }}
                      className={`p-3.5 rounded-2xl text-right transition border cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-white border-2 border-[#8B1E2D] shadow-md ring-2 ring-[#8B1E2D]/20'
                          : 'bg-white/80 border-[#C5A059]/30 hover:border-[#8B1E2D]/50'
                      }`}
                    >
                      <div>
                        <span className="text-[10px] font-black text-[#8B1E2D] bg-[#8B1E2D]/10 px-2 py-0.5 rounded-full mb-1 inline-block">
                          {script.tone}
                        </span>
                        <h4 className="text-xs font-bold text-[#1E1B18] line-clamp-2 mt-1">
                          {script.title}
                        </h4>
                      </div>
                      <span className="text-[10px] text-[#C5A059] font-bold mt-2">
                        المدة التقديرية: ~{script.durationSeconds} ثانية
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Script Viewer & Player */}
              <div className="bg-white rounded-3xl p-6 border-2 border-[#C5A059]/40 shadow-lg space-y-4 text-right">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-100 text-amber-900 text-xs font-black px-3 py-1 rounded-full border border-amber-300">
                      {selectedScript.tone}
                    </span>
                    <span className="text-xs text-[#5E5852] font-semibold">
                      الهدف: {selectedScript.targetCategory}
                    </span>
                  </div>

                  <button
                    onClick={() => handleCopy(selectedScript.fullScript)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#8B1E2D] hover:bg-[#FAF5E8] px-3 py-1.5 rounded-xl border border-[#C5A059]/40 transition"
                    title="نسخ النص للإعلانات"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'تم النسخ' : 'نسخ النص'}</span>
                  </button>
                </div>

                {/* Hook */}
                <div className="bg-[#FAF5E8] p-3 rounded-xl border-r-4 border-[#8B1E2D] text-xs font-bold text-[#8B1E2D]">
                  الافتتاحية الحماسية: « {selectedScript.hook} »
                </div>

                {/* Full Script Box */}
                <div className="p-4 rounded-2xl bg-[#FFFDF7] border border-[#C5A059]/30 text-sm sm:text-base leading-relaxed text-[#1E1B18] font-medium selection:bg-amber-300">
                  {selectedScript.fullScript}
                </div>

                {/* Big Play / Stop Action Bar */}
                <div className="pt-3 border-t border-[#F3EADB] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePlayScript(selectedScript.fullScript)}
                      className={`inline-flex items-center gap-2 px-7 py-3 rounded-2xl font-black text-sm shadow-lg transition cursor-pointer ${
                        isPlaying
                          ? 'bg-red-700 hover:bg-red-800 text-white animate-pulse'
                          : 'bg-[#8B1E2D] hover:bg-[#66101F] text-white shadow-[#8B1E2D]/30'
                      }`}
                    >
                      {isPlaying ? (
                        <>
                          <Square className="w-4 h-4 fill-white" />
                          <span>إيقاف الصوت</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-5 h-5 fill-amber-300 text-amber-300" />
                          <span>تشغيل الإعلان الصوتي الحماسي 🎙️</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => playCommercialIntroSound()}
                      className="px-4 py-3 rounded-2xl border border-[#C5A059] bg-white text-[#8B1E2D] text-xs font-bold hover:bg-[#FAF5E8] transition"
                      title="تجربة مؤثر الجرس والإيقاع الإعلاني"
                    >
                      نغمة الإعلان 🔔
                    </button>
                  </div>

                  <span className="text-xs text-[#5E5852] font-semibold">
                    شُعبة حرفي للأدوات الصحية • عامية سودانية
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* Custom script generator */
            <div className="bg-white rounded-3xl p-6 border-2 border-[#C5A059]/40 shadow-lg space-y-4 text-right">
              <div>
                <label className="block text-xs font-bold text-[#1E1B18] mb-1.5">
                  اكتب أي نص إعلاني بالعامية السودانية لتوليد صوته فوراً:
                </label>
                <textarea
                  rows={4}
                  placeholder="مثلاً: يا أهلنا الطيبين! عروض السباكة وصلت.. مغاسل وخلاطات مية المية مع شُعبة حرفي للأدوات الصحية!"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full p-4 rounded-2xl bg-[#FAF5E8] border border-[#C5A059] text-sm outline-none focus:border-[#8B1E2D] leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={() => {
                    if (customText.trim()) {
                      handlePlayScript(customText);
                    } else {
                      showToast('warning', 'الرجاء إدخال نص إعلاني أولاً');
                    }
                  }}
                  className="inline-flex items-center gap-2 bg-[#8B1E2D] hover:bg-[#66101F] text-white px-6 py-3 rounded-2xl font-black text-xs sm:text-sm shadow-md cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-amber-300 text-amber-300" />
                  <span>توليد وتشغيل الصوت للإعلان المخصص</span>
                </button>

                {customText && (
                  <button
                    onClick={() => handleCopy(customText)}
                    className="text-xs font-bold text-[#8B1E2D] hover:underline"
                  >
                    نسخ النص
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
