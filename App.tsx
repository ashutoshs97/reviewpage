import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Search, Copy, Check, Film, X, Heart, 
  Maximize2, Share2, Clock, User, Video, 
  ChevronDown, Sun, Moon, Volume2, VolumeX,
  ArrowUp, ExternalLink, ListFilter, Eye, EyeOff
} from 'lucide-react';

// --- Types ---
interface Review {
  id: number;
  title: string;
  year: string;
  genre: string;
  verdict: string;
  content: string;
  // Extended Metadata
  director: string;
  cinematography?: string;
  runtime?: string;
  image: string; // Unsplash ID
  themeColor: string; // Hex for background dynamic lighting
  spoilerText?: string; // Optional spoiler content
}

type SortOption = 'newest' | 'oldest' | 'az' | 'runtime';

// --- Data ---
const REVIEWS_DATA: Review[] = [
  {
    id: 1,
    title: "Monster: The Ed Gein Story",
    year: "2025",
    genre: "Thriller",
    verdict: "Rattling",
    director: "Max Winkler",
    cinematography: "Paul Koestner",
    runtime: "450 min", // Approx for 9 episodes
    image: "photo-1518281361980-b26bfd552bd6", // Dark moody atmosphere
    themeColor: "#52525b", // Zinc 600
    content: "Max Winkler’s series doesn't just recount facts; it drags you into the basement. Charlie Hunnam disappears completely, shedding his charisma to inhabit a terrifying, awkward void. Visually, the show nails the flat, gray despair of the Midwest, playing out more like a cold police transcript than a TV drama. It tightens the screws slowly until you walk away rattled."
  },
  {
    id: 2,
    title: "Midsommar",
    year: "2019",
    genre: "Horror",
    verdict: "Bad Trip",
    director: "Ari Aster",
    cinematography: "Pawel Pogorzelski",
    runtime: "148 min",
    image: "photo-1526047932273-341f2a7631f9", // Bright flowers
    themeColor: "#ca8a04", // Yellow 600
    content: "Most horror hides in the dark, but Midsommar burns you with relentless sunlight. Ari Aster twists a standard 'cabin in the woods' setup into a psychedelic breakup nightmare, anchored by Florence Pugh’s devastating grief. It feels less like a movie and more like a hallucination, warping your moral compass so effectively that the smiling villagers become more terrifying than any monster.",
    spoilerText: "The final smile is not one of happiness, but of total psychotic break."
  },
  {
    id: 3,
    title: "Capernaum",
    year: "2018",
    genre: "International",
    verdict: "Devastating",
    director: "Nadine Labaki",
    cinematography: "Christopher Aoun",
    runtime: "126 min",
    image: "photo-1542358935-7b0be8848719", // Gritty street
    themeColor: "#9a3412", // Orange 800
    content: "Capernaum isn't just a movie; it feels like a bruised rib. Nadine Labaki drops you directly into the suffocating slums of Beirut, where a young boy tries to survive a world that totally failed him. The camera doesn't glide; it stalks him through the dust and chaos. It’s gritty, exhausting, and burns through the screen, leaving you feeling less like an audience member and more like a witness."
  },
  {
    id: 4,
    title: "Uncut Gems",
    year: "2019",
    genre: "Thriller",
    verdict: "Anxiety-Inducing",
    director: "Safdie Brothers",
    cinematography: "Darius Khondji",
    runtime: "135 min",
    image: "photo-1550100136-e074fa714874", // Neon chaos
    themeColor: "#0891b2", // Cyan 600
    content: "Uncut Gems feels less like a movie and more like a two-hour panic attack. The directors trap you in a loud, tight space filled with shouting and pure greed. It moves fast and refuses to let you rest. Adam Sandler is a total shock here, playing a guy hooked on the chaos, and you feel every bit of the stress as he keeps digging himself into a deeper hole."
  },
  {
    id: 5,
    title: "Life, and Nothing More…",
    year: "1992",
    genre: "International",
    verdict: "Gentle",
    director: "Abbas Kiarostami",
    cinematography: "Homayun Payvar",
    runtime: "95 min",
    image: "photo-1447752875215-b2761acb3c5d", // Nature/Road
    themeColor: "#166534", // Green 700
    content: "Life, and Nothing More… is a quiet road trip that feels totally real. The director drives us through a place wrecked by a huge earthquake, but instead of just sadness, you see people fixing their roofs and talking about soccer. It isn't about death; it is about how life just keeps moving. It doesn't try to shock you, serving as a gentle reminder to look for hope in the rubble."
  },
  {
    id: 6,
    title: "Where Is the Friend’s House?",
    year: "1987",
    genre: "International",
    verdict: "Essential",
    director: "Abbas Kiarostami",
    cinematography: "Farhad Saba",
    runtime: "83 min",
    image: "photo-1509216242873-7786f446f465", // Zig zag path / hills
    themeColor: "#b45309", // Amber 700
    content: "Where Is the Friend’s House? takes a simple mix-up—a lost notebook—and turns it into a quest that feels like life or death. The story is quiet, but the tension is loud. You watch young Ahmed run from village to village, trying to help a classmate while adults just talk over him. It is frustrating. Kiarostami doesn't use big effects; he just uses the zigzag path on a hill to show how hard it can be to do the right thing when you are small and alone."
  },
  {
    id: 7,
    title: "Requiem for a Dream",
    year: "2000",
    genre: "Drama",
    verdict: "Brutal",
    director: "Darren Aronofsky",
    cinematography: "Matthew Libatique",
    runtime: "102 min",
    image: "photo-1516575150278-77136aed6920", // Red dress / drugs
    themeColor: "#dc2626", // Red 600
    content: "Requiem for a Dream isn't a movie you enjoy; it is a movie you survive. Aronofsky uses fast cuts and jarring sounds to mimic the rush of addiction, dragging you into a nightmare that feels way too real. It starts with simple hopes—like fitting into a red dress—but slowly spirals into pure panic. The camera shakes and snaps, making you feel the walls closing in. It is a masterpiece, sure, but it leaves a pit in your stomach that stays there for days."
  },
  {
    id: 8,
    title: "Masaan",
    year: "2015",
    genre: "International",
    verdict: "Raw",
    director: "Neeraj Ghaywan",
    cinematography: "Avinash Arun",
    runtime: "109 min",
    image: "photo-1561577555-2292d3f6d713", // Fire / Ganges
    themeColor: "#ea580c", // Orange 600
    content: "Masaan hits you hard, setting two stories about loss and escape against the smoke of Varanasi. You watch characters fight to keep their heads up after tragedy strikes, and it feels raw. The movie doesn't try to be flashy; it just lets the sadness sit there. It breaks your heart, but leaves you with the feeling that even when everything turns to ash, life somehow finds a way to move forward."
  },
  {
    id: 9,
    title: "About Elly",
    year: "2009",
    genre: "International",
    verdict: "Tense",
    director: "Asghar Farhadi",
    cinematography: "Hossein Jafarian",
    runtime: "119 min",
    image: "photo-1468581264429-2548ef9eb732", // Sea
    themeColor: "#2563eb", // Blue 600
    content: "About Elly tricks you, starting as a fun beach trip before the mood snaps into something heavy and grey. You don't need scary monsters to feel fear here; the restless sea and the noisy wind do all the work. It peels back the layers of polite society, watching secrets build up until the tension is almost too much to take. It leaves you questioning how well you really know the people around you."
  },
  {
    id: 10,
    title: "The Perfect Neighbor",
    year: "2025",
    genre: "Documentary",
    verdict: "Urgent",
    director: "Geeta Gandbhir",
    cinematography: "Various",
    runtime: "98 min",
    image: "photo-1555618165-22d7b8782079", // Police lights
    themeColor: "#4f46e5", // Indigo 600
    content: "The Perfect Neighbor feels less like a documentary and more like a warning. Director Geeta Gandbhir refuses to use actors or boring interviews. Instead, she builds the whole story from shaky police body cameras and 911 calls. You watch a simple feud over playing children slowly rot into something violent. It is frustrating. You see the warning signs flashing for months, but the system just shrugs."
  }
];

const CATEGORIES = ["All", "Favorites", "Horror", "Drama", "Documentary", "Thriller", "International"];

// --- Sound Utility ---
// Uses Web Audio API for lightweight, generated UI sounds without external assets
const playSound = (type: 'click' | 'hover' | 'open' | 'toggle', enabled: boolean) => {
  if (!enabled) return;
  const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContext) return;
  
  const ctx = new AudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  
  osc.connect(gain);
  gain.connect(ctx.destination);
  
  const now = ctx.currentTime;
  
  if (type === 'click') {
    // High pitch, short blip
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.15);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.start(now);
    osc.stop(now + 0.15);
  } else if (type === 'hover') {
    // Very subtle low airy pop
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(200, now);
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0, now + 0.05);
    osc.start(now);
    osc.stop(now + 0.05);
  } else if (type === 'open') {
    // Rising swell
    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.linearRampToValueAtTime(500, now + 0.3);
    gain.gain.setValueAtTime(0.02, now);
    gain.gain.linearRampToValueAtTime(0, now + 0.3);
    osc.start(now);
    osc.stop(now + 0.3);
  } else if (type === 'toggle') {
    // Mechanical click
    osc.type = 'square';
    osc.frequency.setValueAtTime(400, now);
    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.start(now);
    osc.stop(now + 0.05);
  }
};


// --- Helper Components ---

const SkeletonCard = () => (
  <div className="rounded-xl border border-stone-200 dark:border-white/5 bg-stone-100/50 dark:bg-gray-900/40 p-6 sm:p-8 mb-6 h-[400px] animate-pulse">
    <div className="h-8 bg-stone-300 dark:bg-white/10 rounded w-3/4 mb-4"></div>
    <div className="h-4 bg-stone-300 dark:bg-white/5 rounded w-1/4 mb-8"></div>
    <div className="space-y-3">
      <div className="h-4 bg-stone-200 dark:bg-white/5 rounded w-full"></div>
      <div className="h-4 bg-stone-200 dark:bg-white/5 rounded w-full"></div>
      <div className="h-4 bg-stone-200 dark:bg-white/5 rounded w-5/6"></div>
    </div>
    <div className="mt-12 h-px bg-stone-200 dark:bg-white/5"></div>
    <div className="mt-4 flex justify-end">
      <div className="h-4 bg-stone-300 dark:bg-white/10 rounded w-20"></div>
    </div>
  </div>
);

const CustomCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  
  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div 
      className={`custom-cursor pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full border border-editorial-accent/50 bg-editorial-accent/10 backdrop-blur-sm mix-blend-difference transition-all duration-150 ease-out flex items-center justify-center
        ${isPointer ? 'h-12 w-12 border-editorial-accent' : 'h-8 w-8'}
      `}
      style={{ left: pos.x, top: pos.y }}
    >
      <div className={`rounded-full bg-editorial-accent transition-all duration-150 ${isPointer ? 'h-2 w-2' : 'h-1 w-1'}`}></div>
    </div>
  );
};

// --- Main Components ---

const ReviewCard: React.FC<{ 
  review: Review;
  isFavorite: boolean;
  index: number;
  soundEnabled: boolean;
  onToggleFavorite: (id: number) => void;
  onHover: (color: string) => void;
  onLeave: () => void;
  onOpenModal: (review: Review) => void;
}> = ({ review, isFavorite, index, soundEnabled, onToggleFavorite, onHover, onLeave, onOpenModal }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    playSound('click', soundEnabled);
    const textToCopy = `"${review.title}" (${review.year}) - Verdict: ${review.verdict}\n\n${review.content}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="group relative break-inside-avoid mb-6 rounded-xl border border-stone-200 dark:border-white/5 bg-white/60 dark:bg-gray-900/40 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-editorial-accent/50 hover:ring-1 hover:ring-editorial-accent/50 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] overflow-hidden cursor-none opacity-0 animate-fade-in-up"
      style={{ animationDelay: `${index * 150}ms` }}
      onMouseEnter={() => {
        onHover(review.themeColor);
        playSound('hover', soundEnabled);
      }}
      onMouseLeave={onLeave}
      onClick={() => {
        playSound('open', soundEnabled);
        onOpenModal(review);
      }}
    >
      
      {/* Noise Texture Overlay */}
      <div className="absolute inset-0 z-0 bg-noise opacity-30 mix-blend-overlay pointer-events-none"></div>

      {/* Background Image (Subtle) */}
      <div 
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-10 transition-all duration-700 group-hover:scale-105 bg-cover bg-center grayscale mix-blend-overlay"
        style={{ backgroundImage: `url(https://images.unsplash.com/${review.image}?auto=format&fit=crop&w=800&q=60)` }}
      />
      
      {/* Gradient Overlay for Readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-stone-50/50 via-stone-50/80 to-stone-50/95 dark:from-gray-900/90 dark:via-gray-900/80 dark:to-gray-900/95" />

      {/* Favorite Button */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          playSound('click', soundEnabled);
          onToggleFavorite(review.id);
        }}
        className="absolute top-4 right-4 z-20 p-2 rounded-full transition-all duration-300 hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 focus:outline-none"
      >
        <Heart 
          size={20} 
          className={`transition-colors duration-300 ${isFavorite ? 'fill-editorial-accent text-editorial-accent' : 'text-editorial-mutedLight/50 dark:text-editorial-muted/50 hover:text-editorial-accent'}`}
        />
      </button>

      <div className="relative z-10 p-6 sm:p-8 flex flex-col h-full">
        {/* Header */}
        <div className="flex flex-col gap-2 mb-6 pr-8">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-serif text-2xl font-semibold leading-tight text-editorial-textLight dark:text-editorial-text group-hover:text-editorial-accent transition-colors duration-300">
              {review.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-sm text-editorial-mutedLight dark:text-editorial-muted">
            <span>{review.year}</span>
            <span className="w-1 h-1 rounded-full bg-editorial-muted/50" />
            <span>{review.director}</span>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 mt-3">
            <span className="inline-flex items-center rounded-full border border-editorial-accent/20 bg-editorial-accent/5 px-2.5 py-0.5 text-xs font-medium text-editorial-accent backdrop-blur-sm">
              {review.verdict}
            </span>
            <span className="text-xs font-medium text-stone-500 dark:text-gray-500 uppercase tracking-wider">
              {review.genre}
            </span>
          </div>
        </div>

        {/* Content with Drop Cap */}
        <div className="flex-grow">
          <p className="font-sans text-[0.95rem] leading-relaxed text-stone-600 dark:text-gray-300/90 antialiased font-light first-letter:text-4xl first-letter:font-serif first-letter:text-editorial-accent first-letter:mr-3 first-letter:float-left first-letter:leading-none">
            {review.content}
          </p>
        </div>

        {/* Footer / Action */}
        <div className="mt-8 flex items-center justify-between border-t border-stone-200 dark:border-white/5 pt-4">
          <button className="text-xs text-editorial-mutedLight dark:text-editorial-muted hover:text-black dark:hover:text-white transition-colors flex items-center gap-1 group/expand">
             <Maximize2 size={12} />
             <span className="opacity-0 -translate-x-2 group-hover/expand:opacity-100 group-hover/expand:translate-x-0 transition-all duration-300">Read More</span>
          </button>

          <div className="relative">
             <div className={`absolute -top-8 right-0 transition-all duration-300 pointer-events-none ${copied ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>
                <span className="text-xs font-medium text-editorial-accent tracking-wide bg-stone-100 dark:bg-black/80 px-2 py-1 rounded border border-stone-200 dark:border-white/10 shadow-sm">Copied!</span>
             </div>
             <button
              onClick={handleCopy}
              className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-editorial-mutedLight dark:text-editorial-muted hover:text-editorial-accent transition-colors duration-300"
            >
              <span className="hidden sm:inline">Copy Review</span>
              <div className={`p-2 rounded-full bg-black/5 dark:bg-white/5 transition-all duration-300 hover:bg-editorial-accent/10 ${copied ? 'text-editorial-accent' : ''}`}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ReviewModal: React.FC<{ 
  review: Review | null; 
  soundEnabled: boolean;
  onClose: () => void;
}> = ({ review, soundEnabled, onClose }) => {
  const [zenMode, setZenMode] = useState(false);

  if (!review) return null;

  const toggleZen = () => {
    playSound('toggle', soundEnabled);
    setZenMode(!zenMode);
  };

  const zenClass = zenMode 
    ? "fixed inset-0 z-[100] bg-[#f5f5f4] dark:bg-[#1c1917] flex justify-center overflow-y-auto"
    : "fixed inset-0 z-[100] flex items-center justify-center p-4";

  if (zenMode) {
    return (
      <div className={zenClass}>
         <div className="w-full max-w-2xl px-8 py-20 min-h-screen">
            <div className="fixed top-8 right-8 z-50 flex gap-4">
              <button onClick={toggleZen} className="text-stone-400 hover:text-stone-900 dark:hover:text-white transition-colors" title="Exit Zen Mode">
                <EyeOff size={24} />
              </button>
              <button onClick={onClose} className="text-stone-400 hover:text-stone-900 dark:hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>
            
            <div className="animate-fade-in-up space-y-8">
              <h1 className="font-serif text-5xl font-bold text-stone-900 dark:text-stone-100 text-center leading-tight mb-12">
                {review.title}
              </h1>
              <div className="flex justify-center items-center gap-4 text-stone-500 dark:text-stone-400 font-sans text-sm tracking-widest uppercase mb-16">
                 <span>{review.year}</span>
                 <span>•</span>
                 <span>{review.director}</span>
                 <span>•</span>
                 <span>{review.verdict}</span>
              </div>
              <p className="font-serif text-xl sm:text-2xl leading-relaxed text-stone-800 dark:text-stone-300 antialiased text-justify">
                {review.content}
              </p>
              {review.spoilerText && (
                <div className="mt-12 p-8 bg-stone-100 dark:bg-stone-900/50 rounded-sm border-l-2 border-red-400">
                   <p className="font-sans text-sm text-red-500 uppercase tracking-widest mb-4">Spoiler</p>
                   <p className="font-serif text-lg text-stone-700 dark:text-stone-400 italic">
                     {review.spoilerText}
                   </p>
                </div>
              )}
            </div>
         </div>
      </div>
    );
  }

  return (
    <div className={zenClass}>
      <div className="absolute inset-0 bg-stone-200/80 dark:bg-black/80 backdrop-blur-md transition-opacity" onClick={onClose} />
      <div className="relative w-full max-w-2xl transform overflow-hidden rounded-2xl border border-stone-200 dark:border-white/10 bg-stone-50 dark:bg-[#0f0f11] shadow-2xl transition-all animate-fade-in-up max-h-[90vh] overflow-y-auto custom-scrollbar">
        
        {/* Modal Header Image */}
        <div className="relative h-48 sm:h-64 w-full overflow-hidden shrink-0">
          <div className="absolute inset-0 bg-gradient-to-t from-stone-50 dark:from-[#0f0f11] to-transparent z-10" />
          <img 
            src={`https://images.unsplash.com/${review.image}?auto=format&fit=crop&w=1200&q=80`} 
            alt={review.title} 
            className="h-full w-full object-cover opacity-60"
          />
          <div className="absolute top-4 right-4 z-20 flex gap-2">
            <button 
              onClick={toggleZen}
              className="p-2 rounded-full bg-white/50 dark:bg-black/50 hover:bg-white/80 dark:hover:bg-white/10 text-black dark:text-white transition-colors"
              title="Enter Zen Mode"
            >
              <Eye size={20} />
            </button>
            <button 
              onClick={onClose}
              className="p-2 rounded-full bg-white/50 dark:bg-black/50 hover:bg-white/80 dark:hover:bg-white/10 text-black dark:text-white transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="relative z-20 px-6 sm:px-10 pb-10 -mt-12">
          <div className="inline-flex items-center rounded-full border border-editorial-accent/30 bg-stone-100/80 dark:bg-black/50 px-3 py-1 text-xs font-medium text-editorial-accent backdrop-blur-md mb-4 shadow-lg">
            {review.verdict}
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 dark:text-white mb-2">{review.title}</h2>
          <div className="flex flex-wrap items-center gap-4 text-sm text-editorial-mutedLight dark:text-editorial-muted mb-8">
            <span className="flex items-center gap-1"><Clock size={14}/> {review.year}</span>
            <span className="flex items-center gap-1"><Video size={14}/> {review.runtime || 'N/A'}</span>
            <span className="flex items-center gap-1"><User size={14}/> {review.director}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-stone-200 dark:border-white/5 pt-8">
             <div className="sm:col-span-2 prose prose-invert">
                <p className="text-stone-600 dark:text-gray-300 font-sans leading-relaxed text-lg font-light">
                  {review.content}
                </p>
                {review.spoilerText && (
                  <div className="mt-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-500/10 group cursor-pointer relative overflow-hidden">
                    <div className="absolute inset-0 bg-stone-100/90 dark:bg-black/80 flex items-center justify-center group-hover:opacity-0 transition-opacity duration-500 z-10">
                       <span className="text-red-600 dark:text-red-400 text-xs font-bold uppercase tracking-widest">Spoiler (Hover to reveal)</span>
                    </div>
                    <p className="text-red-800 dark:text-red-200/80 blur-sm group-hover:blur-0 transition-all duration-500">
                      {review.spoilerText}
                    </p>
                  </div>
                )}
             </div>
             
             <div className="space-y-6">
                <div>
                   <h4 className="text-xs font-bold uppercase tracking-widest text-editorial-mutedLight dark:text-editorial-muted mb-2">Director</h4>
                   <p className="text-stone-800 dark:text-white font-serif">{review.director}</p>
                </div>
                <div>
                   <h4 className="text-xs font-bold uppercase tracking-widest text-editorial-mutedLight dark:text-editorial-muted mb-2">Cinematography</h4>
                   <p className="text-stone-800 dark:text-white font-serif">{review.cinematography || 'Unknown'}</p>
                </div>
                
                {/* External Links */}
                <div>
                   <h4 className="text-xs font-bold uppercase tracking-widest text-editorial-mutedLight dark:text-editorial-muted mb-2">External Links</h4>
                   <div className="flex flex-col gap-2">
                     <a 
                       href={`https://letterboxd.com/search/${encodeURIComponent(review.title)}`} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="flex items-center justify-between text-sm text-stone-600 dark:text-gray-400 hover:text-editorial-accent dark:hover:text-editorial-accent transition-colors"
                     >
                       <span>Letterboxd</span>
                       <ExternalLink size={12} />
                     </a>
                     <a 
                       href={`https://www.imdb.com/find?q=${encodeURIComponent(review.title)}`} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="flex items-center justify-between text-sm text-stone-600 dark:text-gray-400 hover:text-editorial-accent dark:hover:text-editorial-accent transition-colors"
                     >
                       <span>IMDb</span>
                       <ExternalLink size={12} />
                     </a>
                   </div>
                </div>

                <div>
                   <h4 className="text-xs font-bold uppercase tracking-widest text-editorial-mutedLight dark:text-editorial-muted mb-2">Share</h4>
                   <button 
                    onClick={() => {
                       if (navigator.share) {
                         navigator.share({ title: review.title, text: review.content }).catch(console.error);
                       } else {
                         navigator.clipboard.writeText(window.location.href);
                       }
                    }}
                    className="flex items-center gap-2 text-editorial-accent hover:text-black dark:hover:text-white transition-colors"
                   >
                     <Share2 size={16} /> <span className="text-sm">Share Review</span>
                   </button>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredColor, setHoveredColor] = useState<string | null>(null);
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);
  const [isLoading, setIsLoading] = useState(true);
  
  // New States
  const [sortOption, setSortOption] = useState<SortOption>('newest');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  
  // Theme State
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
       return localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return true;
  });

  // Sound State
  const [soundEnabled, setSoundEnabled] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('ghostwriter_sound') !== 'false';
    }
    return true;
  });

  // Favorites State with persistence
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem('ghostwriter_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ghostwriter_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('ghostwriter_sound', String(soundEnabled));
  }, [soundEnabled]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Dynamic Favicon Effect
  useEffect(() => {
    const link = document.getElementById('dynamic-favicon') as HTMLLinkElement;
    if (link) {
      const color = isDark ? '#ffffff' : '#0a0a0c';
      // Encoded SVG string
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='${encodeURIComponent(color)}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='2' y='2' width='20' height='20' rx='2.18' ry='2.18'></rect><line x1='7' y1='2' x2='7' y2='22'></line><line x1='17' y1='2' x2='17' y2='22'></line><line x1='2' y1='12' x2='22' y2='12'></line><line x1='2' y1='7' x2='7' y2='7'></line><line x1='2' y1='17' x2='7' y2='17'></line><line x1='17' y1='17' x2='22' y2='17'></line><line x1='17' y1='7' x2='22' y2='7'></line></svg>`;
      link.href = `data:image/svg+xml,${svg}`;
    }
  }, [isDark]);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const bgBlob1Ref = useRef<HTMLDivElement>(null);
  const bgBlob2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (y / height) * 100;
      
      setScrollProgress(scrolled);
      setIsScrolled(y > 50);
      setShowScrollTop(y > window.innerHeight * 2);

      if (bgBlob1Ref.current) bgBlob1Ref.current.style.transform = `translate3d(0, -${y * 0.15}px, 0)`;
      if (bgBlob2Ref.current) bgBlob2Ref.current.style.transform = `translate3d(0, -${y * 0.08}px, 0)`;
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.title = activeCategory === "All" 
      ? "The Ghostwriter's Ledger" 
      : `${activeCategory} | The Ghostwriter's Ledger`;
  }, [activeCategory]);

  const processedReviews = useMemo(() => {
    // 1. Filter
    const filtered = REVIEWS_DATA.filter((review) => {
      let matchesCategory = true;
      if (activeCategory === "Favorites") {
        matchesCategory = favorites.includes(review.id);
      } else if (activeCategory !== "All") {
        matchesCategory = review.genre === activeCategory;
      }
      const matchesSearch = 
        review.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        review.content.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    // 2. Sort
    return filtered.sort((a, b) => {
      switch (sortOption) {
        case 'newest':
          return parseInt(b.year) - parseInt(a.year);
        case 'oldest':
          return parseInt(a.year) - parseInt(b.year);
        case 'az':
          return a.title.localeCompare(b.title);
        case 'runtime':
          const runtimeA = parseInt(a.runtime || '0');
          const runtimeB = parseInt(b.runtime || '0');
          return runtimeB - runtimeA;
        default:
          return 0;
      }
    });
  }, [activeCategory, searchQuery, favorites, sortOption]);

  const visibleReviews = processedReviews.slice(0, visibleCount);
  const hasMore = visibleReviews.length < processedReviews.length;

  return (
    <div className="min-h-screen w-full bg-editorial-light dark:bg-[#0a0a0c] text-editorial-textLight dark:text-editorial-text selection:bg-editorial-accent/30 selection:text-white relative overflow-hidden transition-colors duration-500">
      
      <CustomCursor />
      
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 h-1 bg-editorial-accent z-[100]" style={{ width: `${scrollProgress}%` }} />

      {/* Scroll To Top Button */}
      <button
        onClick={() => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          playSound('click', soundEnabled);
        }}
        className={`fixed bottom-8 right-8 z-[90] p-3 rounded-full bg-white dark:bg-stone-800 shadow-lg border border-stone-200 dark:border-white/10 text-stone-900 dark:text-white transition-all duration-500 hover:scale-110 hover:bg-editorial-accent dark:hover:bg-editorial-accent ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
      >
        <ArrowUp size={20} />
      </button>

      {/* Background Gradient Mesh */}
      <div className="fixed inset-0 z-0 pointer-events-none transition-colors duration-1000 overflow-hidden">
        <div 
          ref={bgBlob1Ref}
          className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full opacity-40 dark:opacity-60 blur-[120px] transition-colors duration-700 ease-in-out will-change-transform mix-blend-multiply dark:mix-blend-normal"
          style={{ backgroundColor: hoveredColor || (isDark ? '#1a1a20' : '#e7e5e4') }}
        />
        <div 
          ref={bgBlob2Ref}
          className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full opacity-30 dark:opacity-40 blur-[120px] transition-transform duration-75 ease-out will-change-transform bg-stone-300 dark:bg-blue-900/10 mix-blend-multiply dark:mix-blend-normal" 
        />
      </div>

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        
        {/* Navigation / Toggle */}
        <div className="absolute top-6 right-4 sm:right-8 z-50 flex items-center gap-3">
           <button 
             onClick={() => {
               setSoundEnabled(!soundEnabled);
               playSound('toggle', !soundEnabled); // Play sound if turning ON
             }}
             className="p-3 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 backdrop-blur hover:bg-black/10 dark:hover:bg-white/10 transition-colors group"
             title={soundEnabled ? "Mute Sounds" : "Enable Sounds"}
           >
             {soundEnabled ? <Volume2 size={20} className="text-stone-700 dark:text-stone-300" /> : <VolumeX size={20} className="text-stone-400 dark:text-stone-600" />}
           </button>
           <button 
             onClick={() => {
               setIsDark(!isDark);
               playSound('toggle', soundEnabled);
             }}
             className="p-3 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 backdrop-blur hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
           >
             {isDark ? <Sun size={20} className="text-white" /> : <Moon size={20} className="text-stone-800" />}
           </button>
        </div>

        {/* Hero Section */}
        <header className="pt-24 pb-16 text-center animate-fade-in-up">
          <div className="inline-flex items-center justify-center p-3 mb-6 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5">
             <Film className="w-5 h-5 text-editorial-accent opacity-80" />
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight text-stone-900 dark:text-white mb-6 leading-tight drop-shadow-sm dark:drop-shadow-2xl">
            The Ghostwriter's <span className="text-editorial-accent italic font-light">Ledger</span>
          </h1>
          <div className="max-w-2xl mx-auto">
            <p className="font-sans text-lg md:text-xl text-editorial-mutedLight dark:text-editorial-muted font-light tracking-wide mb-8">
              Film criticism. Stripped back. No spoilers.
            </p>
            
            {/* Signature Line */}
            <div className="flex items-center justify-center gap-4 opacity-70">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-editorial-accent/40"></div>
              <span className="font-serif italic text-lg text-editorial-accent/90">Words by Ashutosh</span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-editorial-accent/40"></div>
            </div>
          </div>
        </header>

        {/* Sticky Filter Bar */}
        <div className={`sticky top-6 z-50 mb-12 transition-all duration-300 ${isScrolled ? 'translate-y-0' : 'translate-y-2'}`}>
          <div className="mx-auto max-w-5xl rounded-2xl border border-stone-200 dark:border-white/10 bg-white/70 dark:bg-gray-900/60 backdrop-blur-2xl shadow-xl dark:shadow-2xl p-2 sm:p-3 relative overflow-visible">
            <div className="flex flex-col md:flex-row items-center gap-4 justify-between">
              
              {/* Category Pills */}
              <div className="w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                <div className="flex items-center gap-2 px-1">
                  {CATEGORIES.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setActiveCategory(category);
                        setVisibleCount(6);
                        playSound('click', soundEnabled);
                      }}
                      className={`
                        relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap flex items-center gap-1.5
                        ${activeCategory === category 
                          ? 'text-white bg-stone-900 dark:bg-white/10 shadow-[0_0_20px_-5px_rgba(199,163,121,0.3)] border border-editorial-accent/30' 
                          : 'text-stone-500 dark:text-gray-400 hover:text-stone-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 border border-transparent'}
                      `}
                    >
                      {category === "Favorites" && (
                        <Heart size={12} className={activeCategory === "Favorites" ? "fill-current" : ""} />
                      )}
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                {/* Search Input */}
                <div className="relative flex-grow md:w-48 group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-stone-400 dark:text-gray-500 group-focus-within:text-editorial-accent transition-colors duration-300" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="block w-full pl-10 pr-4 py-2 bg-stone-100 dark:bg-black/20 border border-stone-200 dark:border-white/5 rounded-full text-sm text-stone-900 dark:text-gray-200 placeholder-stone-400 dark:placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-editorial-accent/50 focus:bg-white dark:focus:bg-black/40 transition-all duration-300"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => {
                        setSearchQuery('');
                        playSound('click', soundEnabled);
                      }}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-400 dark:text-gray-500 hover:text-black dark:hover:text-white"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                {/* Sort Dropdown */}
                <div className="relative">
                  <button 
                    onClick={() => {
                      setIsSortOpen(!isSortOpen);
                      playSound('click', soundEnabled);
                    }}
                    className="p-2 rounded-full bg-stone-100 dark:bg-black/20 border border-stone-200 dark:border-white/5 hover:bg-stone-200 dark:hover:bg-white/10 transition-colors text-stone-600 dark:text-stone-400"
                  >
                    <ListFilter size={18} />
                  </button>
                  
                  {isSortOpen && (
                    <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-stone-200 dark:border-white/10 bg-white dark:bg-[#151518] shadow-xl overflow-hidden z-[60] animate-fade-in-up" style={{ animationDuration: '0.2s' }}>
                      <div className="p-1">
                        {[
                          { id: 'newest', label: 'Newest First' },
                          { id: 'oldest', label: 'Oldest First' },
                          { id: 'az', label: 'Alphabetical (A-Z)' },
                          { id: 'runtime', label: 'Longest Runtime' },
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            onClick={() => {
                              setSortOption(opt.id as SortOption);
                              setIsSortOpen(false);
                              playSound('click', soundEnabled);
                            }}
                            className={`w-full text-left px-4 py-2 text-sm rounded-lg transition-colors ${sortOption === opt.id ? 'bg-editorial-accent/10 text-editorial-accent' : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-white/5'}`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {isLoading ? (
             // Skeleton Loading State
             Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          ) : visibleReviews.length > 0 ? (
            visibleReviews.map((review, index) => (
              <ReviewCard 
                key={review.id} 
                review={review} 
                index={index}
                isFavorite={favorites.includes(review.id)}
                soundEnabled={soundEnabled}
                onToggleFavorite={toggleFavorite}
                onHover={setHoveredColor}
                onLeave={() => setHoveredColor(null)}
                onOpenModal={setSelectedReview}
              />
            ))
          ) : (
            <div className="text-center py-24 opacity-50 break-inside-avoid">
              <Film className="mx-auto h-12 w-12 text-stone-300 dark:text-gray-600 mb-4" />
              <h3 className="text-xl font-serif text-stone-400 dark:text-gray-300">
                {activeCategory === "Favorites" ? "No favorites yet." : "No records found."}
              </h3>
              <p className="text-stone-400 dark:text-gray-500 font-sans mt-2">
                {activeCategory === "Favorites" ? "Mark reviews with the heart icon." : "Try adjusting your filters."}
              </p>
            </div>
          )}
        </div>

        {/* Load More Button */}
        {!isLoading && hasMore && (
           <div className="mt-16 text-center animate-fade-in-up">
              <button 
                onClick={() => {
                  setVisibleCount(prev => prev + 3);
                  playSound('click', soundEnabled);
                }}
                className="group inline-flex items-center gap-2 px-8 py-3 rounded-full border border-stone-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-stone-100 dark:hover:bg-white/10 hover:border-editorial-accent/30 transition-all duration-300 shadow-lg dark:shadow-none"
              >
                <span className="text-sm font-medium text-editorial-textLight dark:text-editorial-text group-hover:text-black dark:group-hover:text-white">Load More Reviews</span>
                <ChevronDown className="w-4 h-4 text-editorial-mutedLight dark:text-editorial-muted group-hover:text-editorial-accent group-hover:translate-y-1 transition-transform" />
              </button>
           </div>
        )}

      </div>

      {/* Modals */}
      {selectedReview && (
        <ReviewModal 
          review={selectedReview} 
          soundEnabled={soundEnabled}
          onClose={() => {
            playSound('click', soundEnabled);
            setSelectedReview(null);
          }} 
        />
      )}
    </div>
  );
};

export default App;