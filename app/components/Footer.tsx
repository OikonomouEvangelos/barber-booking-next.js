export default function Footer() {
    return (
      <footer className="bg-black text-gray-400 py-12 relative z-20 border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* Column 1: Brand */}
          <div>
            <h3 className="text-2xl font-black text-white uppercase mb-4">
                Barber<span className="text-stone-400">King</span>
            </h3>
            <p className="text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
                Η κορυφαία εμπειρία ανδρικής περιποίησης. Κλείσε το ραντεβού σου online και άσε τους ειδικούς να αναδείξουν το στυλ σου.
            </p>
          </div>
  
          {/* Column 2: Hours */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-4">Ωραριο</h4>
            <ul className="space-y-2 text-sm">
                <li>Δευτέρα - Παρασκευή: <span className="text-white">10:00 - 20:00</span></li>
                <li>Σάββατο: <span className="text-white">09:00 - 17:00</span></li>
                <li>Κυριακή: <span className="text-stone-400">Κλειστά</span></li>
            </ul>
          </div>
  
          {/* Column 3: Contact */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest mb-4">Επικοινωνια</h4>
            <ul className="space-y-2 text-sm">
                <li>📍 Τσιμισκή 12, Θεσσαλονίκη</li>
                <li>📞 2310 123 456</li>
                <li>✉️ info@barberking.gr</li>
            </ul>
          </div>
        </div>
        
       <div className="text-center mt-12 pt-8 border-t border-zinc-900 text-xs text-zinc-600">
              © 2026 BarberKing. All rights reserved. Design by{' '}
                <a 
                  href="https://www.instagram.com/vaggelisoikonomou/"  
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-stone-300 transition-colors duration-300 underline decoration-zinc-800 underline-offset-4 cursor-pointer"
          >
                    Oikonomou Evangelos
                </a>
    .
      </div>
      </footer>
    );
  }