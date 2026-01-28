import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface PopupModelProps {
  trigger: React.ReactNode;
  title: string;
  description: string;
  onConfirm: (value: string) => void;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const PopupModel = ({
  trigger,
  title,
  description,
  onConfirm,
  open,
  onOpenChange,
}: PopupModelProps) => {
  const [inputValue, setInputValue] = useState("");

  const handleSave = () => {
    if (inputValue.trim()) {
      onConfirm(inputValue);
      setInputValue("");
      onOpenChange(false);
    }
  };

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <PopoverHeader>
          <PopoverTitle>{title}</PopoverTitle>
          <PopoverDescription>{description}</PopoverDescription>
        </PopoverHeader>

        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Input
              id="title"
              placeholder="Enter title..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSave();
              }}
            />
          </div>
          <Button onClick={handleSave}>Create</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default PopupModel;
