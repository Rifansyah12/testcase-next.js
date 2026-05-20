import Link from "next/link";
import styles from "../styles/Users.module.css";

export async function getStaticProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();

  return {
    props: {
      users,
    },
  };
}

export default function Home({ users }) {
  return (
    <div className={styles.container}>
      <h1>Navigasi Semua Soal</h1>

      {/* Tombol navigasi ke halaman test */}
      <div className={styles.navButtons}>
        <Link href="/articles" className={styles.navButton}>
          Soal 1: Artikel (Static)
        </Link>
        <Link href="/register" className={styles.navButton}>
          Soal 4: Form Register
        </Link>
        <Link href="/galery" className={styles.navButton}>
          Soal 5: Galeri Gambar
        </Link>
        <a
          href="/api/products"
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.navButton} ${styles.navButtonApi}`}>
          Soal 3: API Products
        </a>
      </div>

      <h1>Daftar Pengguna (Soal 2)</h1>
      <ul className={styles.userList}>
        {users.map((user) => (
          <li key={user.id}>
            <Link href={`/users/${user.id}`}>
              {user.name} - {user.email}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
