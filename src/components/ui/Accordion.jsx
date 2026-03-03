import { FiChevronDown } from 'react-icons/fi';

const Accordion = ({ items, active, onToggle }) => {
  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const open = active === idx;
        return (
          <div key={item.q} className="overflow-hidden rounded-2xl border border-studio-line bg-white">
            <button
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              onClick={() => onToggle(idx)}
            >
              <span className="text-sm font-semibold text-studio-ink sm:text-base">{item.q}</span>
              <FiChevronDown className={`transition ${open ? 'rotate-180' : ''}`} />
            </button>
            <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-sm text-studio-muted sm:text-base">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
