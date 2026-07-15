"use client";

import { useState, useMemo, useEffect } from "react";

// Ορισμός Τύπων (TypeScript Types)
interface Barber {
  id: number;
  name: string;
  image: string;
  specialty: string;
  quote: string;
  workStart: number;
  workEnd: number;
}

interface Slide {
  type: "shop" | "barber";
  title: string;
  subtitle: string;
  text: string;
  image: string;
  hasStats?: boolean;
}

interface Appointment {
  id?: string;
  name: string;
  phone: string;
  service: string;
  barber: string;
  date: string;
  time: string;
}

// ΔΕΔΟΜΕΝΑ BARBERS
const BARBERS: Barber[] = [
  { 
    id: 1, 
    name: "NIKOS", 
    image: "/barber1.png", 
    specialty: "FADE MASTER",
    quote: "Για μένα, το κούρεμα δεν είναι απλά δουλειά. Είναι αρχιτεκτονική. Κάθε fade πρέπει να έχει τη σωστή γεωμετρία για να αναδείξει τα χαρακτηριστικά σου.",
    workStart: 10, workEnd: 20
  },
  { 
    id: 2, 
    name: "GEORGE", 
    image: "/barber2.png", 
    specialty: "BEARD EXPERT",
    quote: "Η λεπτομέρεια στο ξύρισμα ξεχωρίζει τον ερασιτέχνη από τον επαγγελματία. Συνδυάζω παραδοσιακές τεχνικές με hot towel θεραπείες για το απόλυτο αποτέλεσμα.",
    workStart: 9, workEnd: 17
  },
  { 
    id: 3, 
    name: "DIMI", 
    image: "/barber3.png", 
    specialty: "CLASSIC CUTS",
    quote: "Το κλασικό δεν πεθαίνει ποτέ. Φέρνω την old-school αισθητική στο σήμερα, με έμφαση στο ψαλίδι και το φυσικό look που διαρκεί.",
    workStart: 12, workEnd: 21
  },
];

// ΔΕΔΟΜΕΝΑ ΓΙΑ ΤΟ LEGACY SLIDER
const LEGACY_SLIDES: Slide[] = [
  {
    type: "shop",
    title: "The Legacy",
    subtitle: "EST. 2025",
    text: "Ιδρύθηκε με σκοπό να επαναπροσδιορίσει την ανδρική περιποίηση. Στο BarberKing, δεν προσφέρουμε απλά ένα κούρεμα, αλλά μια εμπειρία ανανέωσης. Η ομάδα μας αποτελείται από παθιασμένους experts που συνδυάζουν την τεχνική αρτιότητα με την αισθητική.",
    image: "/shop.webp",
    hasStats: true
  },
  ...BARBERS.map(barber => ({
    type: "barber" as const,
    title: barber.name,
    subtitle: barber.specialty,
    text: barber.quote,
    image: barber.image,
    hasStats: false
  }))
];

const GALLERY_IMAGES = [
  "/cut1.jpg",
  "/cut2.jpg",
  "/cut3.webp",
  "/cut4.jpg"
];

export default function IndexPage() {
  const [step, setStep] = useState(1);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [service, setService] = useState("Ανδρικό Κούρεμα");
  const [date, setDate] = useState("");
  const [time, setTime] = useState(""); 
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [bookedTimes, setBookedTimes] = useState<string[]>([]);
  const [legacyIndex, setLegacyIndex] = useState(0);
  
  // --- ΝΕΟ: Ελέγχουμε την ημερομηνία με ασφάλεια (Client-side) ---
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    setMinDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  const handleLegacyPrev = () => {
    setLegacyIndex((prev) => (prev === 0 ? LEGACY_SLIDES.length - 1 : prev - 1));
  };

  const handleLegacyNext = () => {
    setLegacyIndex((prev) => (prev === LEGACY_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const possibleSlots = useMemo(() => {
    if (!selectedBarber) return [];
    let slots = [];
    for (let i = selectedBarber.workStart; i < selectedBarber.workEnd; i++) {
        slots.push(`${i.toString().padStart(2, "0")}:00`);
        slots.push(`${i.toString().padStart(2, "0")}:30`);
    }
    return slots;
  }, [selectedBarber]);

  useEffect(() => {
    if (selectedBarber && date) {
        fetch("http://192.168.1.4:4000/appointments")
            .then(res => res.json())
            .then((data: Appointment[]) => {
                const taken = data
                    .filter(app => app.barber === selectedBarber.name && app.date === date)
                    .map(app => app.time);
                setBookedTimes(taken);
            })
            .catch(() => console.error("Αποτυχία φόρτωσης ραντεβού. Βεβαιωθείτε ότι το API τρέχει."));
    }
  }, [date, selectedBarber]);

  function handleBarberSelect(barber: Barber) {
    setSelectedBarber(barber);
    setStep(2);
    setTime("");
    setDate(""); 
    setBookedTimes([]); 
    setTimeout(() => {
        document.getElementById("booking-form")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }

  async function handleSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (!selectedBarber) return;
    if (!date || !time || !name || !phone) return alert("Συμπλήρωσε όλα τα πεδία!");

    try {
        const response = await fetch("http://192.168.1.4:4000/appointment", {
            method: "POST",
            body: JSON.stringify({ name, phone, service, barber: selectedBarber.name, date, time }),
            headers: { "Content-Type": "application/json" },
        });
        if (response.ok) {
            alert("🎉 Το ραντεβού έκλεισε!");
            window.location.reload();
        }
    } catch (e) {
        alert("Σφάλμα σύνδεσης");
    }
  }

  return (
    <div className="min-h-screen bg-transparent text-white font-sans w-full relative selection:bg-stone-300 selection:text-black">

      {/* FIXED VIDEO */}
      <div className="fixed inset-0 w-full h-full overflow-hidden z-0">
        <video key="/video.mp4" autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover grayscale opacity-70">
            <source src="/video.mp4" type="video/mp4" />
            <img src="https://images.unsplash.com/photo-1503951914875-452162b7f30a?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="Backup Hero Background" />
        </video>
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* HERO SECTION */}
      <div className="relative w-full h-[85vh] md:h-screen flex items-center justify-center overflow-hidden z-10">
        <div className="text-center px-4 max-w-5xl mx-auto">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase mb-4 drop-shadow-2xl text-white">
                Barber<span className="text-stone-400">King</span>
            </h1>
            <p className="text-stone-200 text-lg md:text-2xl font-medium max-w-2xl mx-auto drop-shadow-lg leading-relaxed shadow-black/50">
                Εκεί που η παράδοση συναντά το σύγχρονο στυλ.
            </p>
            <button onClick={() => document.getElementById("barbers-section")?.scrollIntoView({ behavior: "smooth" })} className="mt-10 px-10 py-4 bg-stone-200 text-black font-black text-lg tracking-wider rounded-none hover:bg-white transition transform hover:scale-105 shadow-2xl shadow-white/10 border-2 border-stone-200 hover:border-white">
                ΚΛΕΙΣΕ ΡΑΝΤΕΒΟΥ ΤΩΡΑ
            </button>
        </div>
      </div>

      <div className="relative z-20 bg-zinc-950/95 shadow-2xl shadow-black border-t border-zinc-800">
        
        {/* --- SECTION 2: THE LEGACY (SLIDER) --- */}
        <div className="w-full px-4 py-24 border-b border-zinc-800">
            <div className="max-w-7xl mx-auto">
                
                {/* SLIDER NAVIGATION & HEADER */}
                <div className="flex justify-between items-end mb-8 border-b border-zinc-800 pb-4">
                    <h2 className="text-4xl md:text-5xl font-black uppercase text-white">
                        {legacyIndex === 0 ? "The Legacy" : "Our Team"}
                    </h2>
                    
                    {/* ARROWS */}
                    <div className="flex gap-2 relative z-50">
                        <button type="button" onClick={handleLegacyPrev} className="w-12 h-12 flex items-center justify-center border border-zinc-700 bg-black text-white hover:bg-stone-200 hover:text-black transition duration-300">
                            ←
                        </button>
                        <button type="button" onClick={handleLegacyNext} className="w-12 h-12 flex items-center justify-center border border-zinc-700 bg-black text-white hover:bg-stone-200 hover:text-black transition duration-300">
                            →
                        </button>
                    </div>
                </div>

                {/* SLIDER CONTENT */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center min-h-[500px]">
                    
                    {/* TEXT SIDE */}
                    <div className="order-2 md:order-1 animate-slide" key={`text-${legacyIndex}`}>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-0.5 w-12 bg-stone-400"></div>
                            <span className="text-stone-400 font-bold tracking-[0.2em] uppercase text-sm">
                                {LEGACY_SLIDES[legacyIndex].subtitle}
                            </span>
                        </div>
                        
                        <h3 className="text-5xl md:text-6xl font-black text-white uppercase mb-6 leading-none">
                            {LEGACY_SLIDES[legacyIndex].title}
                        </h3>
                        
                        <p className="text-stone-300 text-lg leading-relaxed mb-6 font-light">
                            {LEGACY_SLIDES[legacyIndex].text}
                        </p>
                        
                        {/* Εμφάνιση Stats ΜΟΝΟ στο πρώτο slide (Shop) */}
                        {LEGACY_SLIDES[legacyIndex].hasStats && (
                            <div className="grid grid-cols-3 gap-8 border-t border-zinc-800 pt-8 mt-8">
                                <div><span className="block text-3xl font-black text-white">10+</span><span className="text-xs text-stone-500 uppercase tracking-widest">Χρονια</span></div>
                                <div><span className="block text-3xl font-black text-white">5k+</span><span className="text-xs text-stone-500 uppercase tracking-widest">Πελατες</span></div>
                                <div><span className="block text-3xl font-black text-white">15</span><span className="text-xs text-stone-500 uppercase tracking-widest">Awards</span></div>
                            </div>
                        )}
                        
                        {/* Αν είναι Barber Slide, βάλε ένα έξτρα κουμπάκι */}
                        {!LEGACY_SLIDES[legacyIndex].hasStats && (
                            <button 
                                onClick={() => {
                                    const barber = BARBERS.find(b => b.name === LEGACY_SLIDES[legacyIndex].title);
                                    if(barber) handleBarberSelect(barber);
                                }}
                                className="mt-8 px-8 py-3 border border-stone-400 text-stone-300 uppercase text-xs font-bold tracking-widest hover:bg-stone-200 hover:text-black transition relative z-50"
                            >
                                Book with {LEGACY_SLIDES[legacyIndex].title}
                            </button>
                        )}
                    </div>

                    {/* IMAGE SIDE */}
                    <div className="order-1 md:order-2 h-[500px] relative border border-zinc-800 animate-slide" key={`img-${legacyIndex}`}>
                         <img 
                            src={LEGACY_SLIDES[legacyIndex].image} 
                            className="w-full h-full object-cover grayscale" 
                            alt="Slide Image"
                         />
                         <div className="absolute inset-0 bg-black/10 pointer-events-none"></div>
                    </div>
                </div>
            </div>
        </div>

        {/* --- SECTION 3: OUR WORK (GALLERY) --- */}
        <div className="w-full px-4 py-24 border-b border-zinc-800 bg-black">
             <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black uppercase text-white">Our Work</h2>
                        <div className="h-0.5 w-24 bg-stone-400 mt-4"></div>
                    </div>
                    <p className="hidden md:block text-stone-500 text-sm uppercase tracking-widest font-bold">Latest Cuts & Styles</p>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {GALLERY_IMAGES.map((img, index) => (
                        <div key={index} className="aspect-square relative group overflow-hidden border border-zinc-800 cursor-pointer">
                            <img src={img} className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-110" alt={`Gallery style ${index + 1}`} />
                            <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition duration-500"></div>
                            <div className="absolute bottom-0 left-0 p-4 opacity-0 group-hover:opacity-100 transition duration-300 transform translate-y-4 group-hover:translate-y-0">
                                <span className="text-stone-200 text-xs font-bold uppercase tracking-widest bg-black/80 px-2 py-1">View Style</span>
                            </div>
                        </div>
                    ))}
                </div>
             </div>
        </div>

        {/* --- SECTION 4: BARBER SELECTION & FORM --- */}
        <div id="barbers-section" className="w-full px-4 py-24">
            <div className="max-w-7xl mx-auto">
            
                {/* STEP 1: BARBERS */}
                {step === 1 && (
                <div>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-wide text-white drop-shadow-md">Choose Your Expert</h2>
                        <div className="h-0.5 w-24 bg-stone-400 mx-auto mt-4"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 group">
                    {BARBERS.map(barber => (
                        <div 
                        key={barber.id}
                        onClick={() => handleBarberSelect(barber)}
                        className="
                            relative overflow-hidden aspect-[3/4] cursor-pointer
                            transition-all duration-700 ease-out border border-zinc-800
                            group-hover:opacity-40 group-hover:scale-95 group-hover:grayscale
                            hover:!opacity-100 hover:!scale-100 hover:!grayscale-0 hover:!border-stone-200
                            hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:z-10
                            bg-zinc-900
                        "
                        >
                        <img src={barber.image} className="w-full h-full object-cover grayscale transition-transform duration-700 ease-in-out hover:scale-105" alt={barber.name} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90"></div>
                        <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
                            <h3 className="text-4xl font-black text-white uppercase italic tracking-tighter mb-2">{barber.name}</h3>
                            <div className="flex items-center gap-3 mb-3">
                                <div className="h-px w-12 bg-stone-300 transition-all duration-500 group-hover:w-20"></div>
                                <p className="text-stone-300 font-bold text-xs tracking-[0.2em] uppercase shadow-black drop-shadow-md">{barber.specialty}</p>
                            </div>
                            <p className="text-zinc-400 text-sm leading-snug mb-3 opacity-0 group-hover:opacity-100 transition delay-100 duration-500 line-clamp-2">
                                {barber.quote}
                            </p>
                            <p className="text-zinc-600 text-xs font-mono">Ωράριο: {barber.workStart}:00 - {barber.workEnd}:00</p>
                        </div>
                        </div>
                    ))}
                    </div>
                </div>
                )}

                {/* STEP 2: FORM */}
                {step === 2 && selectedBarber && (
                <div id="booking-form" className="max-w-3xl mx-auto">
                    <div className="bg-black border border-zinc-800 p-8 md:p-12 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-stone-500/10 rounded-full blur-3xl pointer-events-none"></div>

                    <button onClick={() => setStep(1)} className="text-zinc-500 hover:text-stone-200 mb-10 flex items-center gap-3 transition group text-lg font-medium relative z-10">
                        <span className="group-hover:-translate-x-1 transition">←</span> Επιστροφή
                    </button>
                    
                    <div className="flex flex-col md:flex-row items-center gap-8 mb-12 border-b border-zinc-800 pb-10 relative z-10">
                        <img src={selectedBarber.image} className="w-32 h-32 object-cover border-2 border-stone-200 shadow-lg" alt={selectedBarber.name} />
                        <div className="text-center md:text-left">
                            <p className="text-stone-400 text-sm uppercase tracking-widest mb-2 font-bold">Επιλέξατε τον expert</p>
                            <h3 className="font-black text-4xl md:text-5xl text-white uppercase">{selectedBarber.name}</h3>
                            <p className="text-zinc-500 text-sm mt-2 max-w-sm">{selectedBarber.quote}</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                        <div className="space-y-3">
                            <label className="text-xs font-bold text-stone-400 uppercase ml-1 tracking-wider">Υπηρεσία</label>
                            <select value={service} onChange={ev => setService(ev.target.value)} className="w-full bg-zinc-900 border border-zinc-700 text-white text-xl p-5 focus:border-stone-200 focus:ring-0 outline-none transition cursor-pointer font-medium rounded-none">
                                <option>Ανδρικό Κούρεμα - 15€</option>
                                <option>Ξύρισμα (Hot Towel) - 10€</option>
                                <option>Full Πακέτο (Hair & Beard) - 22€</option>
                            </select>
                        </div>
                        <div className="space-y-3">
                            <label className="text-xs font-bold text-stone-400 uppercase ml-1 tracking-wider">Ημερομηνία</label>
                            
                            <input 
                                type="date" 
                                min={minDate} 
                                value={date} 
                                onChange={ev => {
                                    const selectedDate = ev.target.value;
                                    if (selectedDate && minDate && selectedDate < minDate) {
                                        alert("Δεν μπορείς να επιλέξεις ημερομηνία στο παρελθόν!");
                                        setDate(""); 
                                    } else {
                                        setDate(selectedDate);
                                    }
                                }} 
                                className="w-full bg-zinc-900 border border-zinc-700 text-white p-5 focus:border-stone-200 outline-none transition font-medium rounded-none" 
                                required 
                            />

                        </div>
                        <div className="space-y-3">
                            <label className="text-xs font-bold text-stone-400 uppercase ml-1 tracking-wider">Ώρα {date ? "(Επίλεξε)" : "(Αναμονή ημερομηνίας)"}</label>
                            <div className="custom-scrollbar grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 max-h-60 overflow-y-auto p-2 border border-zinc-800 bg-zinc-900/30">
                                {!date && <p className="col-span-full text-center text-zinc-600 py-4 italic">Διάλεξε ημερομηνία για να δεις τις ώρες</p>}
                                {date && possibleSlots.map(slot => {
                                    const isTaken = bookedTimes.includes(slot);
                                    return (
                                        <button key={slot} type="button" disabled={isTaken} onClick={() => setTime(slot)} className={`py-3 px-2 text-sm font-bold transition duration-200 border ${isTaken ? "bg-zinc-900 text-zinc-700 border-transparent cursor-not-allowed line-through" : time === slot ? "bg-stone-200 text-black border-stone-200 shadow-lg scale-105" : "bg-transparent text-zinc-400 border-zinc-700 hover:border-stone-200 hover:text-white hover:bg-zinc-800"}`}>
                                            {slot}
                                        </button>
                                    );
                                })}
                            </div>
                            {time && <p className="text-right text-stone-200 text-sm font-bold animate-pulse">Επιλέξατε: {time}</p>}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-stone-400 uppercase ml-1 tracking-wider">Όνομα</label>
                                <input type="text" placeholder="π.χ. Γιάννης Παπ." value={name} onChange={ev => setName(ev.target.value)} className="w-full bg-zinc-900 border border-zinc-700 text-white p-5 focus:border-stone-200 outline-none transition font-medium placeholder-zinc-700 rounded-none" required />
                            </div>
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-stone-400 uppercase ml-1 tracking-wider">Τηλέφωνο</label>
                                <input type="tel" placeholder="69XXXXXXXX" value={phone} onChange={ev => setPhone(ev.target.value)} className="w-full bg-zinc-900 border border-zinc-700 text-white p-5 focus:border-stone-200 outline-none transition font-medium placeholder-zinc-700 rounded-none" required />
                            </div>
                        </div>
                        <button className="w-full bg-stone-200 text-black text-2xl font-black py-6 hover:bg-white transition transform active:scale-95 shadow-xl shadow-white/5 mt-8 uppercase tracking-widest relative overflow-hidden group rounded-none">
                            <span className="relative z-10">ΟΛΟΚΛΗΡΩΣΗ ΚΡΑΤΗΣΗΣ</span>
                            <div className="absolute inset-0 h-full w-0 bg-white/40 transition-all duration-300 group-hover:w-full"></div>
                        </button>
                    </form>
                    </div>
                </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
}