import Link from "next/link";
export default function NavBarMain() {
  return (
    <nav>
      <div className="flex justify-center gap-15 py-5 bg-blue-800 text-white text-bold text-xl">
        <Link href="/home">Home</Link>
        <Link href="/home/login">Login</Link>
        <Link href="/home/register">Register</Link>
      </div>
    </nav>
  );
}
