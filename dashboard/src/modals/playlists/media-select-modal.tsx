import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import GallerySection from "@/sections/gallery-section";
import { useState } from "react";
import type { Media } from "@/types/media";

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
      <DialogContent className="max-w-6xl h-[90vh] flex flex-col p-0 overflow-hidden">
        <DialogHeader className="p-6 border-b">
          <DialogTitle className="text-2xl font-bold">Select Media</DialogTitle>
          <DialogDescription>
            Choose images or videos to add to your playlist.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex-1 overflow-hidden p-6">
          <GallerySection 
            from="modal" 
            multiple={true} 
            onSelectFull={(items) => setSelectedMedia(items)} 
          />
        </div>

        <DialogFooter className="p-6 border-t bg-muted/20">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button 
            onClick={handleConfirm} 
            disabled={selectedMedia.length === 0}
            className="min-w-[120px]"
          >
            Add {selectedMedia.length > 0 ? `${selectedMedia.length} ` : ""}Items
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default MediaSelectModal;
