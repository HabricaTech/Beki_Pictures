import { FILM_ITEMS } from "@/data/films";
import { FilmCollectionView } from "@/components/portfolio/FilmCollectionView";
import { BookingCTA } from "@/components/home/BookingCTA";

export default function FilmsPage() {
  return (
    <>
      <section className="bg-[#211C19] text-[#F7F4EF] pt-36 pb-20 sm:pt-44 sm:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47C55] mb-5">
            FILMS &amp; VIDEOGRAPHY
          </p>
          <h1 className="font-serif font-light text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.06] text-white max-w-3xl">
            Some moments are
            <br />
            <span className="italic text-[#A47C55]">meant to move.</span>
          </h1>
          <p className="font-sans text-base text-[#E8DFD3]/80 max-w-2xl mt-6 leading-relaxed">
            Cinematic event films, wedding highlights, graduation stories, and
            promotional video production crafted in Adama, Ethiopia.
          </p>

          <div className="mt-14">
            <FilmCollectionView films={FILM_ITEMS} />
          </div>
        </div>
      </section>

      <BookingCTA
        serviceName="Video Production"
        whatsappMessage="Hello Beki Pictures, I would like to inquire about Films & Videography."
      />
    </>
  );
}
