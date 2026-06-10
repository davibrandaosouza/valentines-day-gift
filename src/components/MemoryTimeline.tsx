import { memories } from '../data/story';
import { PolaroidCard } from './PolaroidCard';

export const MemoryTimeline = () => {
  return (
    <section className="relative z-20 flex flex-col gap-48 md:gap-64 py-32">
      {memories.map((memory) => {
        const isLeft = memory.side === 'left';

        return (
          <div key={memory.id} className="relative w-full max-w-5xl mx-auto px-4 md:px-12 flex items-center">

            <div className={`w-full flex flex-col md:flex-row gap-16 md:gap-24 items-center ${isLeft ? '' : 'md:flex-row-reverse'}`}>

              <div className="flex-1 flex justify-center">
                <PolaroidCard 
                  label={memory.label}
                  bgClass={memory.bgClass}
                  initialRotation={memory.initialRotation}
                  finalRotation={memory.finalRotation}
                  imageUrl={memory.imageUrl}
                  imagePosition={memory.imagePosition}
                />
              </div>

              <div className={`flex-1 flex flex-col gap-4 max-w-md ${isLeft ? 'text-center md:text-left' : 'text-center md:text-right'} items-center ${isLeft ? 'md:items-start' : 'md:items-end'}`}>
                <span className="font-mono text-sm tracking-widest text-[--color-sage]">{memory.label}</span>
                <h2 className="font-playfair italic text-3xl md:text-4xl text-[--color-terracota]">{memory.title}</h2>
                <p className="font-lora text-lg text-[--color-coffee]/90 leading-relaxed">
                  {memory.text}
                </p>
              </div>

            </div>
          </div>
        );
      })}
    </section>
  );
};
