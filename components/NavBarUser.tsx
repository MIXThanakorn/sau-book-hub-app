import Link from "next/link";
export default function NavBarMain() {
  return (
    <nav className="bg-blue-800 text-white font-bold text-xl">
      <div className="flex justify-between items-center px-8 py-5">
        <div className="flex gap-16">
          <Link href="/user/hub">Book Hub</Link>
          <Link href="/user/bookshelf/yourshelf">Book Shelf</Link>
        </div>
        <Link
          href="/home"
          className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        >
          Logout
        </Link>
      </div>
    </nav>
  );
}
