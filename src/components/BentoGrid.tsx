"use client";

import Image from "next/image";

// Simulated image paths (since we are creating the actual NextJS app, 
// we will put the generated images in the public folder, or reference them via URL if they are external.
// For now, I'll assume they will be in /images/ or we can use placeholder data URLs for the structural code).

// Copying generated images to public folder is ideal, but let's just use regular <img> tags with relative paths for now.
// We will move the generated artifacts into `public/` in a subsequent step.

export default function BentoGrid() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32">
      {/* Outer Grid Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 auto-rows-[140px]">
        
        {/* --- 1. Patient Card (Left Column) --- */}
        <div className="lg:col-span-4 lg:row-span-4 bg-card-main rounded-[32px] p-8 flex flex-col justify-between border border-white/5 relative overflow-hidden">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-full bg-card-secondary overflow-hidden border border-white/10 shrink-0">
                <img src="/patient_avatar.png" alt="Endy Rasmussen" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h3 className="text-[17px] font-medium text-text-primary">Endy Rasmussen</h3>
                <p className="text-[14px] text-text-secondary">ID QZW2398</p>
              </div>
              <button className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center shrink-0 shadow-lg">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
              </button>
            </div>
            
            <div className="space-y-4 mb-10 text-[14px]">
              <div className="grid grid-cols-2">
                <span className="text-text-secondary">Acq.date and time</span>
                <span className="text-text-primary font-medium">9 Nov, 2024 08:25:40 AM</span>
              </div>
              <div className="grid grid-cols-2">
                <span className="text-text-secondary">Sex and age</span>
                <span className="text-text-primary font-medium">Female, 56</span>
              </div>
              <div className="grid grid-cols-2">
                <span className="text-text-secondary">Exp.Index</span>
                <span className="text-text-primary font-medium">294</span>
              </div>
            </div>

            <div className="bg-card-secondary/50 rounded-[20px] p-5 border border-white/5">
              <h4 className="text-[15px] font-medium text-text-primary mb-4">Add scan</h4>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-card-deep">
                  <img src="/shoulder_scan.png" alt="Scan" className="w-full h-full object-cover opacity-80" />
                </div>
                <div>
                  <p className="text-[14px] text-text-primary">Case 1 - normal<br/>clavicle AP 20°<br/>cephalic</p>
                </div>
              </div>
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/5">
                 <span className="text-[12px] text-text-secondary">Workspace:</span>
                 <select className="bg-card-deep text-text-primary text-[12px] py-1.5 px-3 rounded-lg border border-white/10 outline-none">
                   <option>Johnson 08C6</option>
                 </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-card-secondary rounded-[16px] p-4 flex flex-col justify-end h-24 relative overflow-hidden group">
               <div className="absolute top-4 left-4 text-text-primary/20 group-hover:text-text-primary/40 transition-colors">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2.5L17.5 9H13V4.5zM6 20V4h5v7h7v9H6z"/></svg>
               </div>
               <span className="text-[14px] text-text-primary relative z-10 font-medium">Report, pdf</span>
            </div>
            <div className="bg-card-secondary rounded-[16px] p-4 flex flex-col justify-end h-24 relative overflow-hidden group">
               <div className="absolute top-4 left-4 text-text-primary/20 group-hover:text-text-primary/40 transition-colors">
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2.5L17.5 9H13V4.5zM6 20V4h5v7h7v9H6z"/></svg>
               </div>
               <span className="text-[14px] text-text-primary relative z-10 font-medium">Bill, pdf</span>
            </div>
          </div>
        </div>

        {/* --- Middle Column --- */}
        
        {/* 2. AILab Card */}
        <div className="lg:col-span-3 lg:row-span-2 bg-card-main rounded-[32px] p-6 relative overflow-hidden border border-white/5">
           <div className="flex items-center gap-2 text-text-primary font-medium mb-4 z-10 relative">
             <div className="w-5 h-5 flex items-center justify-center">
               <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L9 9H2L7 14L5 21L12 17L19 21L17 14L22 9H15L12 2Z"/></svg>
             </div>
             AILab
           </div>
           
           <div className="absolute top-4 right-6 text-accent text-[12px] z-10 relative">
             99.58 pixels
           </div>
           
           <div className="absolute inset-0 top-12 flex items-center justify-center pointer-events-none">
             <img src="/shoulder_scan.png" alt="AILab overlay" className="w-full h-full object-cover object-top opacity-70 mix-blend-screen" />
             {/* Target overlay visualization */}
             <div className="absolute border border-accent rounded-full w-16 h-16 top-1/4 right-1/4"></div>
             <div className="absolute w-1.5 h-1.5 bg-accent rounded-full top-1/4 right-[25%] mt-[31px] ml-[31px]"></div>
           </div>
        </div>

        {/* 3. Stats Card (Floating/Glassmorphism) - spans over left/middle slightly */}
        <div className="lg:col-span-5 lg:row-span-2 bg-gradient-to-br from-card-secondary to-card-deep rounded-[32px] p-8 border border-white/10 shadow-2xl relative z-20 backdrop-blur-md transform lg:-ml-12 lg:-mt-10 self-center">
            <h3 className="text-[22px] font-medium text-text-primary mb-8 max-w-[200px] leading-tight">AI cuts ER wait: 1h10 saved on visits</h3>
            
            <div className="flex items-end justify-between absolute bottom-8 right-8 left-8">
              <div className="flex items-center gap-2 text-[12px] text-text-secondary bg-card-main/50 px-3 py-1.5 rounded-full border border-white/5">
                 <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L9 9H2L7 14L5 21L12 17L19 21L17 14L22 9H15L12 2Z"/></svg>
                 X-ray analysis
              </div>
              
              <div className="flex gap-4 items-end h-24">
                 <div className="flex flex-col items-center gap-2">
                   <span className="text-[12px] text-text-primary font-medium">3h35</span>
                   <div className="w-12 h-16 border-2 border-dashed border-white/20 rounded-t-sm flex flex-col justify-end">
                     {/* Dashed pattern bg */}
                     <div className="h-full w-full opacity-30" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '4px 4px' }}></div>
                   </div>
                   <span className="text-[10px] text-text-secondary mt-1">With AI</span>
                 </div>
                 <div className="flex flex-col items-center gap-2">
                   <span className="text-[12px] text-text-primary font-medium">4h45</span>
                   <div className="w-12 h-24 bg-accent rounded-t-sm shadow-[0_0_15px_rgba(255,94,58,0.5)]"></div>
                   <span className="text-[10px] text-text-secondary mt-1">Without AI</span>
                 </div>
              </div>
            </div>
        </div>


        {/* --- Right Column --- */}

        {/* 4. Controls Card */}
        <div className="lg:col-span-3 lg:col-start-10 lg:row-span-2 bg-card-main rounded-[32px] p-6 flex flex-col gap-5 border border-white/5">
           <div className="flex items-center justify-between">
             <div className="flex items-center gap-3 text-[14px] text-text-primary">
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
               Invert
             </div>
             <div className="w-10 h-6 bg-accent rounded-full relative cursor-pointer">
               <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
             </div>
           </div>
           
           <div className="flex items-center justify-between">
             <div className="flex items-center gap-3 text-[14px] text-text-primary">
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 2.1l4 4-4 4"/><path d="M3 12.2v-2a4 4 0 0 1 4-4h12"/><path d="M7 21.9l-4-4 4-4"/><path d="M21 11.8v2a4 4 0 0 1-4 4H4"/></svg>
               Flip
             </div>
             <div className="w-10 h-6 bg-card-secondary rounded-full relative cursor-pointer border border-white/10">
               <div className="absolute left-1 top-1 w-4 h-4 bg-text-secondary rounded-full"></div>
             </div>
           </div>

           <div className="mt-2 border-t border-white/5 pt-4">
             <div className="flex items-center gap-3 text-[14px] text-text-primary mb-4">
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
               Adjust visible area
             </div>
             <div className="relative w-full h-1 bg-card-secondary rounded-full mt-2">
               <div className="absolute left-0 top-0 h-full w-[60%] bg-accent rounded-full"></div>
               <div className="absolute left-[60%] top-1/2 -translate-y-1/2 w-4 h-4 bg-accent border-[3px] border-card-main rounded-full shadow-md"></div>
             </div>
             <div className="flex justify-between text-[11px] text-text-secondary mt-3">
               <span>Low</span>
               <span>Moderate</span>
               <span>High</span>
             </div>
           </div>
        </div>

        {/* 5. Doctor Card (Light Theme) */}
        <div className="lg:col-span-3 lg:col-start-10 lg:row-start-3 lg:row-span-2 bg-card-light rounded-[32px] p-6 flex flex-col justify-between border border-gray-100 shadow-xl z-10 relative transform lg:-mt-8 lg:-ml-4">
           <div className="flex items-center justify-between mb-4">
              <div className="w-8 h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="12" cy="12" r="3"/></svg>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <p className="text-[14px] font-medium text-text-light-primary leading-tight">Dr. Johnson</p>
                  <p className="text-[11px] text-text-light-secondary">Radiologist</p>
                </div>
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-100">
                   {/* Avatar placeholder */}
                   <img src="/patient_avatar.png" alt="Doctor" className="w-full h-full object-cover grayscale" />
                </div>
              </div>
           </div>
           
           <h4 className="text-[18px] font-medium text-text-light-primary leading-tight mb-4">Added DICOM<br/>images</h4>
           
           <div className="bg-[#1C1A19] rounded-[20px] p-2 flex gap-2 h-[80px]">
              <div className="flex-1 rounded-[14px] overflow-hidden bg-black/50">
                 <img src="/shoulder_scan.png" className="w-full h-full object-cover" alt="DICOM 1"/>
              </div>
              <div className="flex-1 rounded-[14px] overflow-hidden bg-black/50">
                 <img src="/shoulder_scan.png" className="w-full h-full object-cover scale-x-[-1]" alt="DICOM 2"/>
              </div>
           </div>
        </div>

        {/* --- Bottom Row --- */}

        {/* 6. Chest Scan Card */}
        <div className="lg:col-span-8 lg:col-start-5 lg:row-start-4 lg:row-span-2 bg-card-main rounded-[32px] p-6 lg:p-8 flex gap-8 border border-white/5">
           <div className="flex-1 flex flex-col justify-between max-w-[280px]">
             <div>
               <h3 className="text-[20px] font-medium text-text-primary leading-tight mb-1">Chest</h3>
               <p className="text-[18px] text-text-secondary">ADAMRAS-002</p>
             </div>
             
             <p className="text-[14px] text-text-secondary leading-relaxed mt-4 mb-auto">
               No significant lung field abnormality detected. No blunting in CP angles is seen.
             </p>
             
             <div className="flex items-center gap-4 text-[14px] text-text-secondary font-medium">
               <span>W:256</span>
               <span>L: 128</span>
             </div>
           </div>
           
           <div className="flex-1 relative rounded-[24px] overflow-hidden bg-card-deep border border-white/5 flex flex-col items-center">
              <img src="/chest_xray.png" alt="Chest X-Ray" className="w-full h-full object-cover opacity-80" />
              
              {/* Image Controls Overlay */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-card-main/80 backdrop-blur px-5 py-2.5 rounded-full border border-white/10 text-text-primary">
                 <button><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12H3M3 12L10 5M3 12L10 19"/></svg></button>
                 <div className="w-px h-4 bg-white/20"></div>
                 <button className="flex items-center gap-1">
                   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>
                 </button>
                 <div className="w-px h-4 bg-white/20"></div>
                 <button><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12H21M21 12L14 5M21 12L14 19"/></svg></button>
              </div>
           </div>
        </div>

      </div>
    </section>
  );
}
