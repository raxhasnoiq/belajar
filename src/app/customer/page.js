import Link from 'next/link';

export default function CustomerPage() {
  return (
    <div>
      <h1>Customer Page</h1>
      <p>Ini adalah halaman customer.</p>

      <Link href="/customer/reguler">
        <button style={{ marginTop: '20px' }}>Ke Halaman Reguler</button>
      </Link>
    </div>
  );
}
