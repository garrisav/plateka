import { useState } from "react";
import { ZoomIn, ZoomOut, X } from "lucide-react";
import { Dialog, DialogTrigger, DialogPortal, DialogOverlay, DialogTitle, DialogClose } from "./ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useTr } from "@/lib/i18n";

export function ImageZoom({ src, alt }: { src: string; alt: string }) {
  const tr = useTr();
  const [enlarged, setEnlarged] = useState(false);
  return <Dialog onOpenChange={() => setEnlarged(false)}>
    <DialogTrigger asChild><button className="image-zoom-trigger" aria-label={`${tr("Увеличить изображение")}: ${alt}`} title={tr("Увеличить изображение")}><ZoomIn size={20} /></button></DialogTrigger>
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content className="image-zoom-dialog" aria-describedby={undefined}>
        <div className="image-zoom-toolbar">
          <DialogTitle>{alt}</DialogTitle>
          <button aria-label={tr(enlarged ? "Уменьшить" : "Увеличить")} onClick={() => setEnlarged(!enlarged)}>{enlarged ? <ZoomOut size={22} /> : <ZoomIn size={22} />}</button>
          <DialogClose asChild><button aria-label={tr("Закрыть")}><X size={22} /></button></DialogClose>
        </div>
        <div className={`image-zoom-view${enlarged ? " enlarged" : ""}`}><img src={src} alt={alt} width={1120} height={1408} /></div>
      </DialogPrimitive.Content>
    </DialogPortal>
  </Dialog>;
}