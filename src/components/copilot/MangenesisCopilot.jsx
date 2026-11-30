import { useState, useRef, useEffect } from 'react';
import {
  Terminal,
  Send,
  X,
  ChevronDown,
  ChevronUp,
  Key,
  Bot,
  User,
  RotateCcw,
  CheckCircle2,
  ExternalLink,
  Cpu,
} from 'lucide-react';
import { useScenario } from '../../context/ScenarioContext';
import {
  askMangenesisCopilot,
  COPILOT_SUGGESTIONS,
  GEMINI_MODELS,
  DEFAULT_GEMINI_MODEL,
} from '../../services/copilotService';

/**
 * Safe inline markdown renderer (bold **text** and inline `code`).
 * Zero dangerouslySetInnerHTML — prevents XSS from external LLM responses.
 */
function renderInlineMarkdown(text) {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="text-[#F2EDE4] font-semibold">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code
          key={idx}
          className="px-1 py-0.5 rounded bg-[#0B0A09] border border-[#26231F] text-[#E6A852] font-mono text-[11px]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{token}</span>;
  });
}

function SafeMarkdownBody({ text }) {
  const blocks = (text || '').split('\n\n');
  return (
    <div className="text-xs leading-relaxed space-y-2.5 text-[#CBC4B8]">
      {blocks.map((block, bIdx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith('### ')) {
          return (
            <h4 key={bIdx} className="text-sm font-display font-bold text-[#E6A852] pt-1">
              {trimmed.replace(/^###\s+/, '')}
            </h4>
          );
        }
        if (trimmed.startsWith('#### ')) {
          return (
            <h5 key={bIdx} className="text-[11px] font-mono font-bold text-[#89B8CE] pt-1 uppercase tracking-wider">
              {trimmed.replace(/^####\s+/, '')}
            </h5>
          );
        }
        const lines = trimmed.split('\n');
        if (lines.every((l) => /^(\*|-)\s+/.test(l.trim()))) {
          return (
            <ul key={bIdx} className="list-disc pl-4 space-y-1 text-[#CBC4B8]">
              {lines.map((line, lIdx) => (
                <li key={lIdx}>{renderInlineMarkdown(line.trim().replace(/^(\*|-)\s+/, ''))}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={bIdx} className="text-[#E2DCD2]">
            {renderInlineMarkdown(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

export default function MangenesisCopilot() {
  const { activeMineData, scenarioData } = useScenario();

  const [isOpen, setIsOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState(
    () => localStorage.getItem('mangenesis_gemini_model') || DEFAULT_GEMINI_MODEL
  );
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      thought: `1. Initialized MANGENESIS Copilot reasoning engine.
2. Bound live operational context to ${activeMineData.name || 'Gumgaon Mine'}.
3. Loaded Prithvi-EO-2.0 reserve layer, Chronos-2 forecast bounds, and DGMS Circular 7/1997 limits.`,
      text: `Ready. I am **MANGENESIS COPILOT**, bound to live telemetry for **${activeMineData.name || 'Gumgaon Mine'}**.

Ask about **EX-04 cavitation & MILP dispatch, UNFC 111 measured reserves, Prithvi-EO-2.0 SWIR anomalies, or the ₹18.42 Cr annual ROI**.`,
      timestamp: 'Now',
      isLiveGemini: false,
      modelUsed: 'local-geotech-v2.5',
    },
  ]);

  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [customApiKey, setCustomApiKey] = useState(
    () => localStorage.getItem('mangenesis_gemini_api_key') || ''
  );
  const [keySavedToast, setKeySavedToast] = useState(false);
  const [expandedThoughts, setExpandedThoughts] = useState({ welcome: false });

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const activeModelObj = GEMINI_MODELS.find((m) => m.id === selectedModel) || GEMINI_MODELS[0];

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === 'welcome'
          ? {
              ...m,
              thought: `1. Initialized MANGENESIS Copilot reasoning engine.\n2. Bound live operational context to ${activeMineData.name || 'Gumgaon Mine'}.\n3. Loaded Prithvi-EO-2.0 reserve layer, Chronos-2 forecast bounds, and DGMS Circular 7/1997 limits.`,
              text: `Ready. I am **MANGENESIS COPILOT**, bound to live telemetry for **${activeMineData.name || 'Gumgaon Mine'}**.\n\nAsk about **EX-04 cavitation & MILP dispatch, UNFC 111 measured reserves, Prithvi-EO-2.0 SWIR anomalies, or the ₹18.42 Cr annual ROI**.`,
            }
          : m
      )
    );
  }, [activeMineData.name]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      inputRef.current?.focus();
    }
  }, [isOpen, messages, isThinking]);

  const handleModelChange = (modelId) => {
    setSelectedModel(modelId);
    localStorage.setItem('mangenesis_gemini_model', modelId);
  };

  const handleSend = async (queryText = null) => {
    const textToSend = (queryText || input).trim();
    if (!textToSend || isThinking) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    try {
      const response = await askMangenesisCopilot(textToSend, {
        activeMineData,
        scenarioData,
        modelId: selectedModel,
      });
      const aiMsgId = `ai-${Date.now()}`;

      setMessages((prev) => [
        ...prev,
        {
          id: aiMsgId,
          sender: 'ai',
          thought: response.thought,
          text: response.answer,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isLiveGemini: response.isLiveGemini,
          modelUsed: response.modelUsed,
        },
      ]);

      setExpandedThoughts((prev) => ({ ...prev, [aiMsgId]: true }));
    } catch (err) {
      console.error('Copilot error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          sender: 'ai',
          thought: 'Execution interrupted. Local fallback engaged.',
          text: 'Connection interrupted. Rebound to local geotechnical knowledge engine—please repeat your query.',
          timestamp: 'Now',
          isLiveGemini: false,
          modelUsed: 'local-geotech-v2.5',
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  const toggleThought = (msgId) => {
    setExpandedThoughts((prev) => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  const handleSaveApiKey = () => {
    if (customApiKey.trim()) {
      localStorage.setItem('mangenesis_gemini_api_key', customApiKey.trim());
    } else {
      localStorage.removeItem('mangenesis_gemini_api_key');
    }
    setKeySavedToast(true);
    setTimeout(() => {
      setKeySavedToast(false);
      setShowKeyModal(false);
    }, 1200);
  };

  const handleClearHistory = () => {
    setMessages([messages[0]]);
  };

  return (
    <>
      {/* FLOATING TRIGGER BUTTON (Tactile Solid Mineral Ochre, Zero Glow) */}
      <div className="fixed bottom-5 right-5 z-[2800] flex items-center gap-2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle MANGENESIS AI Copilot"
          className={`flex items-center gap-2.5 px-4 py-2.5 rounded-[8px] font-mono text-xs font-bold transition-colors cursor-pointer border shadow-lg ${
            isOpen
              ? 'bg-[#181613] border-[#D48A29] text-[#E6A852]'
              : 'bg-[#D48A29] hover:bg-[#E09A3D] text-[#0B0A09] border-[#E6A852]'
          }`}
          title="Open MANGENESIS Geotechnical Copilot"
        >
          <Terminal className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>COPILOT</span>
          <span
            className={`hidden sm:inline-block px-1.5 py-0.5 rounded-[4px] text-[9px] uppercase tracking-wider font-semibold ${
              isOpen ? 'bg-[#0B0A09] text-[#A8A095]' : 'bg-[#0B0A09]/15 text-[#0B0A09]'
            }`}
          >
            {customApiKey ? activeModelObj.shortLabel : 'Geotech AI'}
          </span>
        </button>
      </div>

      {/* COPILOT PANEL */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="MANGENESIS AI Copilot"
          className="fixed bottom-20 right-4 sm:right-5 z-[2800] w-[94vw] sm:w-[480px] h-[640px] max-h-[84vh] bg-[#12110F] border border-[#332E28] rounded-[12px] shadow-2xl flex flex-col overflow-hidden font-sans"
        >
          {/* Header */}
          <div className="p-3.5 bg-[#161411] border-b border-[#26231F] flex items-center justify-between gap-2 font-mono">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-[6px] bg-[#1C160E] border border-[#D48A29]/40 flex items-center justify-center text-[#E6A852] shrink-0">
                <Terminal className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-xs font-bold text-[#F2EDE4] uppercase tracking-wider truncate">
                    MANGENESIS Copilot
                  </h3>
                  <span className="flex items-center gap-1 text-[9px] bg-[#4B9B74]/15 border border-[#4B9B74]/35 text-[#78BA99] px-1.5 py-0.2 rounded-[4px] font-bold shrink-0">
                    LIVE
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <select
                    value={selectedModel}
                    onChange={(e) => handleModelChange(e.target.value)}
                    aria-label="Select Gemini Reasoning Model"
                    className="bg-[#0B0A09] border border-[#26231F] text-[10px] text-[#E6A852] rounded-[4px] px-1.5 py-0.5 font-mono cursor-pointer focus:outline-none focus:border-[#D48A29]"
                  >
                    {GEMINI_MODELS.map((m) => (
                      <option key={m.id} value={m.id} className="bg-[#12110F] text-[#F2EDE4]">
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => setShowKeyModal(true)}
                className="p-1.5 rounded-[5px] text-[#A8A095] hover:text-[#E6A852] hover:bg-[#201D19] transition-colors"
                title="Configure Google Gemini API Key"
                aria-label="Configure Google Gemini API Key"
              >
                <Key className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={handleClearHistory}
                className="p-1.5 rounded-[5px] text-[#A8A095] hover:text-[#F2EDE4] hover:bg-[#201D19] transition-colors"
                title="Reset conversation"
                aria-label="Reset conversation"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-[5px] text-[#A8A095] hover:text-[#F2EDE4] hover:bg-[#201D19] transition-colors"
                title="Close Copilot"
                aria-label="Close Copilot"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs bg-[#0B0A09]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-6 h-6 rounded-[5px] bg-[#1C160E] border border-[#D48A29]/35 flex items-center justify-center text-[#E6A852] shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                )}

                <div
                  className={`max-w-[88%] space-y-2 ${
                    msg.sender === 'user'
                      ? 'bg-[#21180E] border border-[#D48A29]/40 text-[#F2EDE4] rounded-[10px] rounded-tr-[3px] p-3'
                      : 'bg-[#12110F] border border-[#26231F] text-[#E2DCD2] rounded-[10px] rounded-tl-[3px] p-3.5'
                  }`}
                >
                  {/* Collapsible Analytical Trace */}
                  {msg.thought && (
                    <div className="bg-[#0B0A09] border border-[#26231F] rounded-[6px] overflow-hidden font-mono text-[11px]">
                      <button
                        onClick={() => toggleThought(msg.id)}
                        className="w-full px-2.5 py-1.5 flex items-center justify-between text-[#A8A095] hover:text-[#E6A852] bg-[#141210] transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-1.5">
                          <Cpu className="w-3 h-3 text-[#D48A29]" aria-hidden="true" />
                          <span className="font-bold text-[10px] uppercase text-[#E6A852]">
                            Reasoning Trace
                          </span>
                          <span className="text-[9px] text-[#7D756A]">
                            ({msg.thought.split('\n').length} steps)
                          </span>
                        </div>
                        {expandedThoughts[msg.id] ? (
                          <ChevronUp className="w-3 h-3" />
                        ) : (
                          <ChevronDown className="w-3 h-3" />
                        )}
                      </button>

                      {expandedThoughts[msg.id] && (
                        <div className="p-2.5 text-[#A8A095] whitespace-pre-line border-t border-[#26231F] text-[10px] leading-relaxed font-mono">
                          {msg.thought}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Safe Pure-React Markdown Body (No dangerouslySetInnerHTML) */}
                  {msg.sender === 'ai' ? (
                    <SafeMarkdownBody text={msg.text} />
                  ) : (
                    <p className="text-xs leading-relaxed text-[#F2EDE4]">{msg.text}</p>
                  )}

                  <div className="flex items-center justify-between pt-1 text-[9px] text-[#7D756A] font-mono">
                    <span>{msg.timestamp}</span>
                    <span>
                      {msg.isLiveGemini ? `Live • ${msg.modelUsed}` : 'Local Geotech Engine'}
                    </span>
                  </div>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-6 h-6 rounded-[5px] bg-[#131E26] border border-[#5B8BA3]/35 flex items-center justify-center text-[#89B8CE] shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                )}
              </div>
            ))}

            {isThinking && (
              <div className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-[5px] bg-[#1C160E] border border-[#D48A29]/35 flex items-center justify-center text-[#E6A852] shrink-0 mt-0.5">
                  <Cpu className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                </div>
                <div className="bg-[#12110F] border border-[#26231F] p-3 rounded-[10px] space-y-1.5 max-w-[82%] font-mono text-xs">
                  <div className="text-[#E6A852] font-bold text-[11px]">
                    Running {customApiKey ? activeModelObj.shortLabel : 'Geotechnical Solver'}...
                  </div>
                  <div className="text-[10px] text-[#A8A095]">
                    Checking {activeMineData.name || 'Gumgaon'} stratigraphy, TreeSHAP drivers &amp; DGMS limits
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Suggestions */}
          <div className="px-3 py-2 bg-[#141210] border-t border-[#26231F] flex items-center gap-1.5 overflow-x-auto no-scrollbar font-mono text-[10px]">
            <span className="text-[#7D756A] shrink-0 uppercase tracking-wider text-[9px] font-bold">
              QUERIES:
            </span>
            {COPILOT_SUGGESTIONS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSend(item.query)}
                disabled={isThinking}
                className="shrink-0 px-2 py-1 rounded-[5px] bg-[#181613] hover:bg-[#221F1A] border border-[#26231F] hover:border-[#D48A29]/50 text-[#CBC4B8] hover:text-[#F2EDE4] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-[#161411] border-t border-[#26231F]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about reserves, shortfall, SWIR ratios, or DGMS limits..."
                aria-label="Ask MANGENESIS Copilot"
                disabled={isThinking}
                className="flex-1 bg-[#0B0A09] border border-[#332E28] focus:border-[#D48A29] rounded-[6px] px-3 py-2 text-xs text-[#F2EDE4] placeholder-[#7D756A] focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim() || isThinking}
                aria-label="Send query"
                className={`p-2 rounded-[6px] font-bold transition-colors cursor-pointer ${
                  input.trim() && !isThinking
                    ? 'bg-[#D48A29] text-[#0B0A09] hover:bg-[#E09A3D]'
                    : 'bg-[#1C1915] text-[#645D53] cursor-not-allowed'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* GOOGLE GEMINI API KEY MODAL */}
      {showKeyModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Configure Google Gemini API Key"
          className="fixed inset-0 z-[3200] flex items-center justify-center p-4 bg-black/80"
        >
          <div className="relative w-full max-w-md bg-[#12110F] border border-[#332E28] rounded-[10px] shadow-2xl p-5 font-mono space-y-4">
            <div className="flex items-center justify-between border-b border-[#26231F] pb-3">
              <div className="flex items-center gap-2 text-[#F2EDE4] font-bold text-xs uppercase tracking-wider">
                <Key className="w-4 h-4 text-[#D48A29]" aria-hidden="true" />
                <span>Configure Gemini 2.5 / 3 API Key</span>
              </div>
              <button
                onClick={() => setShowKeyModal(false)}
                className="p-1 rounded text-[#A8A095] hover:text-[#F2EDE4]"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#CBC4B8] font-sans leading-relaxed">
              MANGENESIS runs an offline-ready <strong>Geotechnical Reasoning Engine</strong> by default. Add a Google AI Studio key to route live queries through <strong>Gemini 2.5 Flash</strong>, <strong>Gemini 2.5 Pro</strong>, or <strong>Gemini 3 Flash Preview</strong>.
            </p>

            <div className="space-y-1.5">
              <label htmlFor="gemini-model-select" className="text-[10px] uppercase text-[#A8A095] font-bold block">
                Active Model:
              </label>
              <select
                id="gemini-model-select"
                value={selectedModel}
                onChange={(e) => handleModelChange(e.target.value)}
                className="w-full bg-[#0B0A09] border border-[#332E28] rounded-[6px] px-3 py-2 text-xs text-[#F2EDE4] focus:outline-none focus:border-[#D48A29] font-mono"
              >
                {GEMINI_MODELS.map((m) => (
                  <option key={m.id} value={m.id} className="bg-[#12110F] text-[#F2EDE4]">
                    {m.label} — {m.badge}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="gemini-key-input" className="text-[10px] uppercase text-[#A8A095] font-bold block">
                Google Gemini API Key:
              </label>
              <input
                id="gemini-key-input"
                type="password"
                value={customApiKey}
                onChange={(e) => setCustomApiKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full bg-[#0B0A09] border border-[#332E28] rounded-[6px] px-3 py-2 text-xs text-[#F2EDE4] focus:outline-none focus:border-[#D48A29] font-mono"
              />
              <span className="text-[10px] text-[#7D756A] block font-sans">
                Stored only in your browser&apos;s localStorage. Sent solely to Google Generative Language API.
              </span>
            </div>

            {keySavedToast && (
              <div className="bg-[#4B9B74]/12 border border-[#4B9B74]/35 text-[#78BA99] p-2 rounded-[5px] text-xs flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Saved! Active model: {activeModelObj.label}</span>
              </div>
            )}

            <div className="pt-2 flex items-center justify-between">
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E6A852] hover:underline text-[11px] flex items-center gap-1"
              >
                <span>Get Gemini Key</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowKeyModal(false)}
                  className="px-3 py-1.5 rounded-[6px] bg-[#181613] hover:bg-[#221F1A] border border-[#332E28] text-xs text-[#CBC4B8] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveApiKey}
                  className="px-3 py-1.5 rounded-[6px] bg-[#D48A29] hover:bg-[#E09A3D] text-xs font-bold text-[#0B0A09] cursor-pointer"
                >
                  Save &amp; Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
