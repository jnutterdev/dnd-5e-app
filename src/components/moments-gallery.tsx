"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { cn } from "cn";
import { XIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
} from "@/components/ui/carousel";
import type { Moment } from "@/lib/campaign";

export interface MomentsGalleryProps {
    moments: Moment[];
    variant?: "grid" | "carousel";
    className?: string;
}

function Thumb({
    moment,
    onClick,
    sizes,
}: {
    moment: Moment;
    onClick: () => void;
    sizes: string;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="group relative block w-full aspect-[4/3] overflow-hidden bg-[#302e2c] border border-[#4a4845] rounded-xs transition-colors hover:border-[#ddd4b0]/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6898a8]"
        >
            <Image
                src={moment.src}
                alt={moment.alt}
                fill
                sizes={sizes}
                className="object-cover grayscale-[0.25] transition-all duration-200 group-hover:grayscale-0 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1a1918]/90 to-transparent px-3 pt-8 pb-2 font-['Cinzel'] text-[9px] tracking-[0.1em] uppercase text-[#b8b098] opacity-0 group-hover:opacity-100 transition-opacity">
                {moment.sessionTitle}
            </span>
        </button>
    );
}

export default function MomentsGallery({
    moments,
    variant = "grid",
    className,
}: MomentsGalleryProps) {
    const [index, setIndex] = useState<number | null>(null);

    const close = useCallback(() => setIndex(null), []);
    const go = useCallback(
        (dir: number) =>
            setIndex((prev) =>
                prev === null
                    ? prev
                    : (prev + dir + moments.length) % moments.length,
            ),
        [moments.length],
    );

    useEffect(() => {
        if (index === null) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
            else if (e.key === "ArrowLeft") go(-1);
            else if (e.key === "ArrowRight") go(1);
        };
        window.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [index, close, go]);

    if (moments.length === 0) return null;

    const active = index === null ? null : moments[index];

    return (
        <>
            {variant === "grid" ? (
                <div
                    className={cn(
                        "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4",
                        className,
                    )}
                >
                    {moments.map((m, i) => (
                        <Thumb
                            key={m.src}
                            moment={m}
                            onClick={() => setIndex(i)}
                            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        />
                    ))}
                </div>
            ) : (
                <Carousel
                    opts={{ align: "start", loop: true }}
                    className={cn("px-10", className)}
                >
                    <CarouselContent>
                        {moments.map((m, i) => (
                            <CarouselItem
                                key={m.src}
                                className="basis-4/5 sm:basis-1/2 lg:basis-1/3"
                            >
                                <Thumb
                                    moment={m}
                                    onClick={() => setIndex(i)}
                                    sizes="(max-width: 640px) 80vw, (max-width: 1024px) 50vw, 33vw"
                                />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
            )}

            {active && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={active.alt}
                    onClick={close}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0a0909]/92 backdrop-blur-sm p-4 sm:p-10"
                >
                    <button
                        type="button"
                        onClick={close}
                        aria-label="Close"
                        className="absolute top-4 right-4 text-[#b8b098] hover:text-[#ddd4b0] p-2"
                    >
                        <XIcon className="w-6 h-6" />
                    </button>

                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            go(-1);
                        }}
                        aria-label="Previous"
                        className="absolute left-2 sm:left-6 text-[#b8b098] hover:text-[#ddd4b0] p-2"
                    >
                        <ChevronLeftIcon className="w-8 h-8" />
                    </button>

                    <figure
                        onClick={(e) => e.stopPropagation()}
                        className="relative flex flex-col items-center max-w-[1100px] w-full"
                    >
                        <div className="relative w-full h-[72vh]">
                            <Image
                                src={active.src}
                                alt={active.alt}
                                fill
                                sizes="(max-width: 1100px) 100vw, 1100px"
                                className="object-contain"
                                priority
                            />
                        </div>
                        <figcaption className="mt-3 text-center font-['Cinzel'] text-[10px] tracking-[0.15em] uppercase text-[#9a8c7e]">
                            {active.sessionTitle}
                            <span className="text-[#6898a8]">
                                {" "}
                                &middot; {index! + 1} / {moments.length}
                            </span>
                        </figcaption>
                    </figure>

                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            go(1);
                        }}
                        aria-label="Next"
                        className="absolute right-2 sm:right-6 text-[#b8b098] hover:text-[#ddd4b0] p-2"
                    >
                        <ChevronRightIcon className="w-8 h-8" />
                    </button>
                </div>
            )}
        </>
    );
}
