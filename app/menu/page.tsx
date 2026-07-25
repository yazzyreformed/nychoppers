import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import styles from "./menu.module.css";

const BLOCKS = {
  salad: {
    src: "/menu-poster/salad-rolls.png",
    width: 412,
    height: 511,
    alt: "Salad Rolls menüsü",
  },
  hot: {
    src: "/menu-poster/hot-chops.png",
    width: 414,
    height: 677,
    alt: "Hot Chops menüsü",
  },
  cold: {
    src: "/menu-poster/cold-cuts.png",
    width: 386,
    height: 882,
    alt: "Cold Cuts menüsü",
  },
  drinks: {
    src: "/menu-poster/drinks.png",
    width: 355,
    height: 363,
    alt: "İçecek menüsü",
  },
};

function MenuBlock({ block, id }: { block: (typeof BLOCKS)[keyof typeof BLOCKS]; id: string }) {
  return (
    <section id={id} className={styles.anchorBlock}>
      <Image
        className={styles.menuBlock}
        src={block.src}
        width={block.width}
        height={block.height}
        alt={block.alt}
        sizes="(max-width: 760px) calc(100vw - 96px), 480px"
      />
    </section>
  );
}

export default function MenuSayfasi() {
  return (
    <>
      <Navbar surface="menu" />
      <div className={styles.shell}>
        <div className={`${styles.checker} ${styles.checkerLeft}`} aria-hidden="true" />
        <div className={`${styles.checker} ${styles.checkerRight}`} aria-hidden="true" />

        <main className={styles.page}>
          <div className={styles.content}>
            <header className={styles.header}>
              <Image
                className={styles.brandLogo}
                src="/menu-poster/logo-kirmizi.png"
                width={1024}
                height={466}
                alt="New York Choppers"
                priority
                sizes="(max-width: 760px) 82vw, 640px"
              />
              <h1 className={styles.title}>
                <Image
                  src="/navbar/menu.png"
                  width={807}
                  height={277}
                  alt="Menü"
                  priority
                  sizes="(max-width: 760px) 42vw, 250px"
                />
              </h1>
            </header>

            <div className={styles.menuGrid}>
              <div className={styles.column}>
                <MenuBlock id="salad-rolls" block={BLOCKS.salad} />
                <MenuBlock id="hot-chops" block={BLOCKS.hot} />
              </div>
              <div className={styles.column}>
                <MenuBlock id="cold-cuts" block={BLOCKS.cold} />
                <MenuBlock id="drinks" block={BLOCKS.drinks} />
              </div>
            </div>
          </div>
        </main>
        <Footer variant="menu" />
      </div>
    </>
  );
}
