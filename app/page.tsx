import Navbar                from "@/components/Navbar";
import Hero                  from "@/components/Hero";
import Karsilama             from "@/components/Karsilama";
import FlexA                 from "@/components/sections/FlexA";
import ChoppersSeridi        from "@/components/sections/ChoppersSeridi";
import AraYazi               from "@/components/sections/AraYazi";
import DogalTazeLezzetli     from "@/components/sections/DogalTazeLezzetli";
import FlexAnimasyon         from "@/components/sections/FlexAnimasyon";
import SosyalMedya           from "@/components/SosyalMedya";
import MusteriYorumlari      from "@/components/MusteriYorumlari";
import Footer                from "@/components/Footer";

export default function AnaSayfa() {
  return (
    <>
      <Navbar />
      <Hero />
      <Karsilama />
      <FlexA />
      <ChoppersSeridi />
      <DogalTazeLezzetli />
      <FlexAnimasyon />
      <AraYazi />
      {/* Sosyal Medya + Yorumlar ortak zemin — ilk sahnenin mavi dokusu.
         Dikeyde mirror ile dikişsiz döşenir (sınır çizgisi yok), 100% auto ile
         net kalır (cover'ın aşırı upscale bulanıklığı giderildi). */}
      <div
        style={{
          backgroundColor: "#1d3f57",
          backgroundImage: "url('/sosyal-zemin/mavi-doku.jpg')",
          backgroundPosition: "top center",
          backgroundRepeat: "repeat-y",
          backgroundSize: "100% auto",
        }}
      >
        <SosyalMedya />
        <MusteriYorumlari />
      </div>
      <Footer />
    </>
  );
}
