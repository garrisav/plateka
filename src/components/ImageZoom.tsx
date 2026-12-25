import { useEffect, useRef, useState } from "react";
import { ZoomIn, X } from "lucide-react";
import { Dialog, DialogTrigger, DialogPortal, DialogOverlay, DialogTitle, DialogClose } from "./ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useTr } from "@/lib/i18n";

export function ImageZoom({ src, alt, x = 50, y = 50, product = false }: { src: string; alt: string; x?: number; y?: number; product?: boolean }) {
  const tr = useTr();
  const [open, setOpen] = useState(false);
  const view = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const centerProduct = () => {
    const frame = view.current;
    const img = image.current;
    if (!frame || !img || product) return;
    img.style.margin = `${frame.clientHeight / 2}px ${frame.clientWidth / 2}px`;
    frame.scrollLeft = img.clientWidth * x / 100;
    frame.scrollTop = img.clientHeight * y / 100;
  };
  useEffect(() => {
    if (!open || product || !view.current) return;
    const observer = new ResizeObserver(centerProduct);
    observer.observe(view.current);
    centerProduct();
    return () => observer.disconnect();
  }, [open, product, x, y]);
  return <Dialog open={open} onOpenChange={setOpen}>
    <DialogTrigger asChild><button className="image-zoom-trigger" aria-label={`${tr("Увеличить изображение")}: ${alt}`} title={tr("Увеличить изображение")}><ZoomIn size={20} /></button></DialogTrigger>
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content className="image-zoom-dialog" aria-describedby={undefined}>
        <div className="image-zoom-toolbar">
          <DialogTitle>{alt}</DialogTitle>
          <DialogClose asChild><button aria-label={tr("Закрыть")}><X size={22} /></button></DialogClose>
        </div>
        <div ref={view} className={`image-zoom-view ${product ? "product" : "enlarged"}`}><img ref={image} onLoad={centerProduct} src={src} alt={alt} width={product ? 900 : 1120} height={product ? 900 : 1408} /></div>
      </DialogPrimitive.Content>
    </DialogPortal>
  </Dialog>;
}