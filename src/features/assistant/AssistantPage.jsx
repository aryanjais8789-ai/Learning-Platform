/**
 * AssistantPage — AI chat interface for study help.
 * Simulated AI responses for exam topics with suggested prompts.
 */
import { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, User, Bot, Lightbulb } from 'lucide-react';
import { aiSuggestedPrompts } from '../../data/seedData';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const aiResponses = {
  'hcf': '**HCF (Highest Common Factor)**\n\nAlso called GCD (Greatest Common Divisor).\n\n**Methods to find HCF:**\n1. **Prime Factorization** — Break both numbers into prime factors, multiply common factors\n2. **Division Method** — Divide larger by smaller, then divisor by remainder, until remainder = 0\n\n**Example:** HCF of 36 and 48\n- 36 = 2² × 3²\n- 48 = 2⁴ × 3\n- HCF = 2² × 3 = **12**\n\n**LCM (Least Common Multiple)**\n- LCM = Product of highest powers of all prime factors\n- LCM(36, 48) = 2⁴ × 3² = **144**\n\n**Important:** HCF × LCM = Product of two numbers',
  'time': '**Time & Work Formulas**\n\n1. If A can do work in **n days**, A\'s 1 day work = **1/n**\n2. If A does 1/n and B does 1/m, together = **1/n + 1/m**\n3. Total days together = **mn/(m+n)**\n\n**Shortcuts:**\n- If A is twice as efficient as B, and B takes 12 days, A takes 6 days\n- Together: (6×12)/(6+12) = 72/18 = **4 days**\n\n**Pipes & Cisterns:** Same concept! Inlet fills, outlet empties.',
  'coding': '**Coding-Decoding Quick Tips**\n\n**Type 1: Letter Coding**\n- Check if letters are shifted by fixed positions (Caesar cipher)\n- Check reverse order (APPLE → ELPPA)\n\n**Type 2: Number Coding**\n- A=1, B=2... Z=26 (Position values)\n- Check if coded number = sum/product of positions\n\n**Type 3: Substitution**\n- One word replaces another systematically\n- Make a substitution table\n\n**Pro Tip:** Always check the simplest pattern first!',
  'article': '**Article 370 of the Indian Constitution**\n\nArticle 370 granted **special autonomous status** to Jammu & Kashmir.\n\n**Key Points:**\n- Added in **Part XXI** (Temporary, Transitional and Special Provisions)\n- J&K had its own **separate constitution**\n- Indian Parliament could not make laws on all subjects for J&K\n- Only Defence, Foreign Affairs, and Communications were under Central Govt\n\n**Abrogation (2019):**\n- On **5 August 2019**, Article 370 was effectively abrogated\n- J&K was bifurcated into two Union Territories: J&K (with legislature) and Ladakh (without)\n- Article 35A was also abolished',
  'syllogism': '**Syllogism Solving Techniques**\n\n**Venn Diagram Method (Recommended for beginners):**\n1. Draw circles for each term\n2. "All A are B" → A circle inside B\n3. "Some A are B" → Circles overlap\n4. "No A is B" → Circles don\'t touch\n5. Check if conclusion is ALWAYS true\n\n**Rules Method (Faster):**\n- All + All = All\n- All + No = No\n- Some + All = Some\n- Some + No = Some Not\n\n**Key:** A conclusion follows only if it\'s true in ALL possible Venn diagrams.',
  'percentage': '**Percentage Short Tricks**\n\n1. **x% of y = y% of x** (25% of 40 = 40% of 25 = 10)\n\n2. **Fraction shortcuts:**\n   - 10% = ÷10, 5% = ÷20, 1% = ÷100\n   - 25% = ÷4, 50% = ÷2, 33.33% = ÷3\n\n3. **Successive % change:** If prices increase by a% then b%:\n   Net effect = a + b + ab/100\n\n4. **Population formula:** P × (1 + R/100)ⁿ\n\n5. **If A is x% more than B**, B is [x/(100+x) × 100]% less than A',
  'freedom': '**Important Dates in Indian Freedom Movement**\n\n- **1857** — First War of Independence (Sepoy Mutiny)\n- **1885** — Indian National Congress founded\n- **1905** — Partition of Bengal (Swadeshi Movement)\n- **1919** — Jallianwala Bagh Massacre, Rowlatt Act\n- **1920** — Non-Cooperation Movement\n- **1930** — Dandi March (Salt Satyagraha), Civil Disobedience\n- **1942** — Quit India Movement ("Do or Die")\n- **1943** — Azad Hind Fauj (INA) by Subhas Chandra Bose\n- **1946** — Cabinet Mission, Interim Government\n- **15 Aug 1947** — Independence Day 🇮🇳',
  'default': 'That\'s a great question! Here\'s what I can help you with:\n\n📚 **Topics I can explain:**\n- Quantitative Aptitude (Percentage, Profit & Loss, Time & Work)\n- Reasoning (Coding-Decoding, Syllogism, Series)\n- English (Grammar rules, Vocabulary tips)\n- GK & Current Affairs\n- Indian Polity & Constitution\n\n💡 **Tips:**\n- Ask specific questions for better answers\n- Try the suggested prompts below\n- Practice regularly with the Practice section\n\nHow can I help you with your exam preparation today?',
};

function getAIResponse(message) {
  const lower = message.toLowerCase();
  if (lower.includes('hcf') || lower.includes('lcm')) return aiResponses.hcf;
  if (lower.includes('time') && lower.includes('work')) return aiResponses.time;
  if (lower.includes('coding') || lower.includes('decoding')) return aiResponses.coding;
  if (lower.includes('article') || lower.includes('370')) return aiResponses.article;
  if (lower.includes('syllogism')) return aiResponses.syllogism;
  if (lower.includes('percentage') || lower.includes('percent')) return aiResponses.percentage;
  if (lower.includes('freedom') || lower.includes('independence')) return aiResponses.freedom;
  return aiResponses.default;
}

export default function AssistantPage() {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Hello! 👋 I\'m your ExamVerse AI study assistant. I can help you understand concepts, solve problems, and prepare for your exams. What would you like to learn today?',
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text) => {
    const message = text || input;
    if (!message.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiMsg = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getAIResponse(message),
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800 + Math.random() * 1200);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      {/* Page Header */}
      <div className="mb-4">
        <h1 className="text-xl font-semibold text-[var(--text-primary)]">AI Assistant</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Ask any exam-related question and get instant explanations.
        </p>
      </div>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-sm ${
              msg.role === 'user'
                ? 'bg-accent-primary/15 text-accent-primary'
                : 'text-white'
            }`}
              style={msg.role === 'assistant' ? { background: 'var(--gradient-primary)' } : {}}
            >
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
              msg.role === 'user'
                ? 'bg-accent-primary text-white rounded-br-md'
                : 'bg-[var(--bg-card)] border border-[var(--border-primary)] text-[var(--text-primary)] rounded-bl-md shadow-sm'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white" style={{ background: 'var(--gradient-primary)' }}>
              <Bot size={16} />
            </div>
            <div className="px-4 py-3 rounded-2xl rounded-bl-md bg-[var(--bg-card)] border border-[var(--border-primary)] shadow-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-[var(--text-tertiary)] animate-bounce" style={{ animationDelay: '0s' }} />
                <span className="w-2 h-2 rounded-full bg-[var(--text-tertiary)] animate-bounce" style={{ animationDelay: '0.1s' }} />
                <span className="w-2 h-2 rounded-full bg-[var(--text-tertiary)] animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested prompts */}
      {messages.length <= 2 && (
        <div className="mb-4">
          <p className="text-xs font-medium text-[var(--text-tertiary)] mb-2 flex items-center gap-1">
            <Lightbulb size={12} /> Suggested questions
          </p>
          <div className="flex flex-wrap gap-2">
            {aiSuggestedPrompts.slice(0, 4).map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                className="px-3 py-1.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-primary)] text-xs text-[var(--text-secondary)] hover:border-accent-primary hover:text-accent-primary transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input area */}
      <div className="flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask anything about your exam topics..."
          className="flex-1 h-11 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-input)] px-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none focus:border-[var(--border-focus)] transition-colors"
          disabled={isTyping}
        />
        <Button
          onClick={() => handleSend()}
          disabled={!input.trim() || isTyping}
          className="!px-4"
        >
          <Send size={16} />
        </Button>
      </div>
    </div>
  );
}
