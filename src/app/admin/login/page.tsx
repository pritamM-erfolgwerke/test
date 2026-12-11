import Image from "next/image";
import Link from "next/link";
import { LoginForm } from "../forms";

export default function LoginPage() {
  return (
    <main className="ops-login">
      <section className="ops-card">
        <Image src="/brand/logo.webp" alt="Cooperion" width={160} height={40} />
        <h1>Website admin</h1>
        <p className="text-cooperion-muted">
          Sign in to manage contact enquiries and product requests.
        </p>
        <LoginForm />
        <Link href="/">Back to Cooperion</Link>
      </section>
    </main>
  );
}
