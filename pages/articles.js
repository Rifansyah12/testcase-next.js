import styles from "../styles/Articles.module.css";

export async function getStaticProps() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  const articles = await res.json();

  return {
    props: {
      articles,
    },
    revalidate: 60, // (optional) ISR
  };
}

export default function Articles({ articles }) {
  return (
    <div className={styles.container}>
      <h1>Daftar Artikel</h1>
      <div className={styles.articleList}>
        {articles.map((article) => (
          <div key={article.id} className={styles.card}>
            <h2>{article.title}</h2>
            <p>{article.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
