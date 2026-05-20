import Image from "next/image";
import styles from "../styles/Gallery.module.css";

// Array URL gambar (pastikan HTTPS dan CORS aman, gunakan placeholder)
const images = [
  "https://picsum.photos/id/1015/400/300", // Landscape
  "https://picsum.photos/id/104/400/300", // Animal
  "https://picsum.photos/id/106/400/300", // Flower
  "https://picsum.photos/id/107/400/300", // Grass
  "https://picsum.photos/id/20/400/300", // Coffee
  "https://picsum.photos/id/26/400/300", // Venice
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
              layout="responsive" // atau "intrinsic"
              // Untuk Next.js 13+ dengan next/image langsung:
              // priority={index === 0}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
