export default function Footer() {
  return (
    <footer className="py-20 bg-[#000000] border-t border-white/5 flex flex-col items-center">
      <div className="w-full max-w-6xl px-6 flex flex-col md:flex-row justify-between items-center gap-12">
        
        {/* Left: Branding */}
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="flex items-center text-4xl font-black text-white uppercase tracking-tighter">
            Vaibhav <span className="text-primary italic">Singh</span>
          </div>
          <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px]">
            Full Stack Developer & Designer
          </p>
        </div>

        {/* Center: Copyright */}
        <div className="flex flex-col items-center gap-2">
          <div className="text-white/40 text-xs font-bold uppercase tracking-widest">
            &copy; {new Date().getFullYear()} VS. Portfolio
          </div>
          <p className="text-gray-600 text-[10px] uppercase font-medium">All Rights Reserved</p>
        </div>

        {/* Right: Built With */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex gap-4">
             {["Next.js", "Framer", "React"].map(tech => (
               <span key={tech} className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{tech}</span>
             ))}
          </div>
          <div className="h-[1px] w-24 bg-primary/20" />
        </div>

      </div>
      
      {/* Massive Background Text */}
      <div className="mt-20 w-full overflow-hidden pointer-events-none opacity-5">
        <h2 className="text-[25vw] font-black text-white leading-none uppercase whitespace-nowrap -mb-12">
          Keep Building. Keep Building.
        </h2>
      </div>
    </footer>
  );
}
