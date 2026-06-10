import { motion, AnimatePresence } from 'framer-motion';

interface LetterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LetterModal = ({ isOpen, onClose }: LetterModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[--color-coffee]/20 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 50, opacity: 0, rotate: 2 }}
            animate={{ y: 0, opacity: 1, rotate: 0 }}
            exit={{ y: 20, opacity: 0, rotate: -2 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative w-full max-w-2xl bg-[#FAF9F6] shadow-2xl p-8 md:p-16 max-h-[90vh] overflow-y-auto border border-[#E8DCCB] rounded-sm"
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            style={{
              backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #8A766320 31px, #8A766320 32px)',
              backgroundAttachment: 'local'
            }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-6 font-mono text-[--color-muted] hover:text-[--color-terracota] text-sm uppercase tracking-widest"
            >
              [ Fechar ]
            </button>

            <div className="mt-8 mb-4">
              <h2 className="font-playfair italic text-3xl text-[--color-coffee] mb-8">Querida Kay, minha player 2,</h2>

              <div className="font-lora text-lg text-[--color-coffee] leading-[32px] space-y-6">
                <p>
                  Escrever sobre nós é algo que eu sempre gosto de fazer, pois são muitos momentos bonitos que temos juntos. Desde o começo, sempre senti o senso de amizade e parceria que eu sempre sonhei ter com a pessoa que quero passar a vida ao lado, e isso é muito valioso pra mim.
                </p>
                <p>
                  Nós passamos por diferentes momentos juntos, 6 anos..., e o que mais me impressiona é como conseguimos nos superar todos os dias. Sempre estamos fazendo coisas diferentes, vivenciando experiências únicas e nos divertindo como se fosse a primeira vez. Minhas memórias com você, derrotariam milhões e milhões de dementadores.
                </p>
                <p>
                  Você é quem eu quero acordar ao lado todos os dias, dividir cada momento, e o sorriso que eu quero ver sempre. Eu te amo muito
                </p>
                <p>
                  Que possamos vivenciar ainda mais momentos juntos, colecionando memórias e escrevendo a nossa história dia após dia, e logo mais, como marido e mulher. Eu te amo demais!
                </p>
              </div>

              <div className="mt-12 text-right">
                <p className="font-playfair italic text-xl text-[--color-terracota]">Com todo meu amor,</p>
                <p className="font-playfair italic text-xl text-[--color-coffee] mt-2">Davi, seu Player 1</p>
                <p className="font-playfair italic text-xl text-[--color-coffee] mt-2">sim, sou o protagonista</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
