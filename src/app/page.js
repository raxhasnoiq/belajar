import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Rakan Nadhif</h1>

      <div style={{ marginTop: '20px' }}>
        <Link href="/customer">
          <button style={{ marginRight: '10px' }}>Ke Halaman Customer</button>
        </Link>

        <Link href="/dashboard">
          <button>Ke Halaman Dashboard</button>
        </Link>
      </div>
    </div>
  );
}
