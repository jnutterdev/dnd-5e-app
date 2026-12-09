"use client";

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselPrevious,
    CarouselNext,
} from "@/components/ui/carousel";
import FellowshipCard from "@/components/fellowshipcard";
import type { Character } from "@/lib/fellowship";

export default function FellowshipCarousel({
    characters,
}: {
    characters: Character[];
}) {
    return (
        <Carousel opts={{ align: "start" }} className="px-10">
            <CarouselContent>
                {characters.map((char) => (
                    <CarouselItem
                        key={char.name}
                        className="basis-1/2 sm:basis-1/3 lg:basis-1/4"
                    >
                        <FellowshipCard
                            name={char.name}
                            player={char.player}
                            characterClass={char.characterClass}
                            level={char.level}
                            race={char.race}
                            status={char.status}
                            portrait={char.portrait}
                            href="/fellowship"
                        />
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
        </Carousel>
    );
}
