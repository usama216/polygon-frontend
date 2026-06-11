
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useMotionTemplate, useScroll, useTransform } from 'framer-motion';
import { X, Maximize2, Loader2 } from 'lucide-react';
import Tilt from './Tilt';
import { fetchPortfolio, fetchCategories } from '../lib/api';
import type { PortfolioItem } from '../types/portfolio';
import type { Category } from '../types/category';

const PortfolioCard: React.FC<{ item: PortfolioItem; index: number; onSelect: (image: string) => void }> = ({
  item,
  index,
  onSelect,
}) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const itemRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ['start end', 'end start'],
  });

  const yParallax = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const background = useMotionTemplate`
    radial-gradient(
      350px circle at ${mouseX}px ${mouseY}px,
      rgba(139, 92, 246, 0.25),
      transparent 80%
    )
  `;

  return (
    <motion.div
      ref={itemRef}
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
        delay: (index % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mb-8 break-inside-avoid"
    >
      <Tilt>
        <motion.div
          onMouseMove={handleMouseMove}
          className="group relative rounded-[40px] overflow-hidden cursor-pointer bg-white/5 border border-white/10"
          onClick={() => onSelect(item.image)}
        >
          <motion.div
            className="pointer-events-none absolute -inset-px rounded-[40px] opacity-0 transition duration-300 group-hover:opacity-100 z-10"
            style={{ background }}
          />
          <motion.img
            src={item.image}
            alt={item.title}
            loading="lazy"
            style={{ y: yParallax }}
            className="w-full grayscale group-hover:grayscale-0 transition-all duration-700 transform scale-110 group-hover:scale-125"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 z-20">
            <div className="text-violet-400 text-xs font-bold uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              {item.category}
            </div>
            <div className="flex items-center justify-between transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h4 className="text-xl font-bold text-white">{item.title}</h4>
              <div className="w-12 h-12 rounded-full glass flex items-center justify-center border border-white/20 group-hover:bg-violet-600 group-hover:border-transparent transition-all">
                <Maximize2 size={18} className="text-white" />
              </div>
            </div>
          </div>
        </motion.div>
      </Tilt>
    </motion.div>
  );
};

const Portfolio: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const containerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;

    async function loadCategories() {
      try {
        const data = await fetchCategories();
        if (!cancelled) setCategories(data.categories);
      } catch {
        if (!cancelled) setError('Could not load categories. Make sure the backend is running.');
      }
    }

    loadCategories();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadItems() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchPortfolio(activeFilter);
        if (!cancelled) setItems(data.items);
      } catch {
        if (!cancelled) {
          setError('Could not load portfolio. Make sure the backend is running.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadItems();
    return () => { cancelled = true; };
  }, [activeFilter]);

  const filters = ['All', ...categories.map((c) => c.name)];

  return (
    <div className="container mx-auto px-6" ref={containerRef}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-sm font-bold text-violet-500 uppercase tracking-widest mb-4">Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white">
            Visual <span className="text-gradient">Masterpieces.</span>
          </h3>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-4"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full glass border text-xs font-bold transition-all ${
                activeFilter === filter
                  ? 'border-violet-500/50 text-white bg-violet-500/10'
                  : 'border-white/10 text-gray-400 hover:text-white hover:border-violet-500/50'
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>
      </div>

      {loading && (
        <div className="flex justify-center py-24">
          <Loader2 className="animate-spin text-violet-500" size={40} />
        </div>
      )}

      {error && !loading && (
        <div className="text-center py-24 glass rounded-3xl border border-red-500/20">
          <p className="text-red-400 font-medium">{error}</p>
          <p className="text-gray-500 text-sm mt-2">Run: cd backend && npm run dev</p>
        </div>
      )}

      {!loading && !error && items.length === 0 && (
        <div className="text-center py-24 glass rounded-3xl">
          <p className="text-gray-400">No portfolio items yet.</p>
        </div>
      )}

      {!loading && !error && items.length > 0 && (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8">
          {items.map((item, index) => (
            <PortfolioCard
              key={item.id}
              item={item}
              index={index}
              onSelect={setSelectedImage}
            />
          ))}
        </div>
      )}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-8 right-8 text-white hover:text-violet-500 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage}
              alt="Portfolio preview"
              className="max-w-full max-h-[90vh] rounded-[32px] shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;
