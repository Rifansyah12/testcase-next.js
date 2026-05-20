import Link from "next/link"; // <-- TAMBAHKAN INI
import styles from "../../styles/Users.module.css";

export async function getServerSideProps(context) {
  const { id } = context.params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  const user = await res.json();

  if (!user.id) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      user,
    },
  };
}

export default function UserDetail({ user }) {
  return (
    <div className={styles.detailContainer}>
      <h1>{user.name}</h1>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Username:</strong> {user.username}
      </p>
      <p>
        <strong>Phone:</strong> {user.phone}
      </p>
      <p>
        <strong>Website:</strong> {user.website}
      </p>
      <h3>Alamat:</h3>
      <p>
        {user.address?.street}, {user.address?.suite}
        <br />
        {user.address?.city}, {user.address?.zipcode}
      </p>
      <h3>Perusahaan:</h3>
      <p>
        {user.company?.name} - {user.company?.catchPhrase}
      </p>
      <Link href="/">Kembali ke daftar</Link>
    </div>
  );
}
