import Image from "next/image";
import styles from "../styles/Gallery.module.css";

const images = [
  "https://picsum.photos/id/1015/400/300",
  "https://picsum.photos/id/104/400/300",
  "https://picsum.photos/id/106/400/300",
  "https://picsum.photos/id/107/400/300",
  "https://picsum.photos/id/20/400/300",
  "https://picsum.photos/id/26/400/300",
];

export default function Gallery() {
  return (
    <div className={styles.container}>
      <h1>Galeri Gambar</h1>
      <div className={styles.grid}>
        {images.map((url, index) => (
          <div key={index} className={styles.card}>
            <Image
              src={url}
              alt={`Gambar ${index + 1}`}
              width={400}
              height={300}
              layout="responsive"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
