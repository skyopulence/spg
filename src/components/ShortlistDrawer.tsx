import { useEffect } from 'react';
import { ArrowRight, Trash2, X } from 'lucide-react';
import { MARKETPLACE_ITEMS } from '../data/ecosystemData';

interface ShortlistDrawerProps {
  open: boolean;
  shortlistedIds: string[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onProceedToEnquiry: () => void;
}

export function ShortlistDrawer({
  open,
  shortlistedIds,
  onClose,
  onRemoveItem,
  onClearAll,
  onProceedToEnquiry,
}: ShortlistDrawerProps) {
  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const selectedItems = MARKETPLACE_ITEMS.filter((item) => shortlistedIds.includes(item.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B1915]/55 backdrop-blur-[2px]"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortlist-drawer-title"
        className="w-full max-w-md bg-[#F6F7F5] text-[#111518] h-full flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[rgba(17,21,24,0.1)] flex items-center justify-between">
          <div>
            <h2 id="shortlist-drawer-title" className="font-display text-[26px] leading-none">
              Service Shortlist
            </h2>
            <p className="mt-1 text-[12px] text-[#5B656D]">
              {selectedItems.length} {selectedItems.length === 1 ? 'track' : 'tracks'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortlist"
            className="w-9 h-9 inline-flex items-center justify-center rounded-sm hover:bg-[#E7EAE5] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {selectedItems.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-[22px] text-[#111518]">Your shortlist is empty</p>
              <p className="mt-2 text-[14px] text-[#5B656D]">
                Save services from the SKY Global Marketplace to combine multiple divisions into one
                enquiry.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[rgba(17,21,24,0.1)]">
              {selectedItems.map((item) => (
                <li key={item.id} className="py-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[12px] text-[#856638] font-mono tabular-nums">
                      {item.index} · {item.divisionName}
                    </p>
                    <p className="mt-1 text-[15px] font-medium text-[#111518]">{item.title}</p>
                    <p className="mt-1 text-[12px] text-[#5B656D]">{item.engagementModel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Remove ${item.title}`}
                    className="p-2 text-[#667077] hover:text-[#9A2B24] transition-colors cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="px-6 py-5 bg-white border-t border-[rgba(17,21,24,0.1)] flex flex-col gap-3">
          {selectedItems.length > 0 && (
            <>
              <button
                type="button"
                onClick={onProceedToEnquiry}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0E3B2E] text-white text-[14px] font-medium rounded-sm hover:bg-[#144D3D] transition-colors cursor-pointer"
              >
                Send Consolidated Enquiry
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClearAll}
                className="w-full py-2 text-[13px] text-[#5B656D] hover:text-[#111518] transition-colors cursor-pointer"
              >
                Clear shortlist
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
