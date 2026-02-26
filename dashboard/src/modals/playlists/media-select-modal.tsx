import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import GallerySection from "@/sections/gallery-section";
import { useState } from "react";
import type { Media } from "@/types/media";
import { ListMusic, CheckCircle2 } from "lucide-react";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (media: Media[]) => void;
}

const MediaSelectModal = ({ open, onOpenChange, onSelect }: Props) => {
  const [selectedMedia, setSelectedMedia] = useState<Media[]>([]);

  const handleConfirm = () => {
    onSelect(selectedMedia);
    onOpenChange(false);
    setSelectedMedia([]); // Reset for next time
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-7xl h-[92vh] gap-0 flex flex-col p-0 overflow-hidden border-none shadow-2xl bg-background/80 backdrop-blur-3xl">
        <DialogHeader className="p-8 pb-0 border-b  bg-muted/10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/20">
              <ListMusic className="w-6 h-6 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-3xl font-black tracking-tight">
                Select Media
              </DialogTitle>
              <DialogDescription className="text-sm font-medium">
                Choose images or videos to add to your sequence.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-hidden p-0">
          <div className="h-full overflow-y-auto p-8 custom-scrollbar">
            <GallerySection
              from="modal"
              multiple={true}
              onSelectFull={(items) => setSelectedMedia(items)}
            />
          </div>
        </div>

        <DialogFooter className="p-8 border-t bg-muted/30 backdrop-blur-md flex items-center justify-between gap-4">
          <div className="flex-1">
            {selectedMedia.length > 0 && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 animate-in fade-in zoom-in duration-300">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span className="text-xs font-black text-primary uppercase tracking-wider">
                  {selectedMedia.length} Items Selected
                </span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={() => onOpenChange(false)}
              className="font-bold hover:bg-black/5 dark:hover:bg-white/5"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={selectedMedia.length === 0}
              className="min-w-[140px] h-11 rounded-xl bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 font-black uppercase tracking-widest text-xs transition-all active:scale-95"
            >
              Add {selectedMedia.length > 0 ? `${selectedMedia.length} ` : ""}
              Items
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default MediaSelectModal;
