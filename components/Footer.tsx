
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5 bg-[#050505]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <a href="#home" className="text-xl font-black tracking-tighter text-white">
              POLYGON<span className="text-violet-500">PARADISE</span>
            </a>
            <p className="text-gray-500 text-xs mt-2 uppercase tracking-widest font-bold">
              3D Production Excellence
            </p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-gray-500 text-xs mb-1">© 2026 Polygon Paradise Studio.</p>
            <p className="text-gray-600 text-[10px] uppercase tracking-widest font-bold">Crafting The Future of 3D</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
