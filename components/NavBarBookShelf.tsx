import Link from "next/link";
export default function NavBarMain() {
  return (
    <nav>
      <div className="flex justify-center gap-6 py-5 bg-amber-800 text-white text-bold text-xl">
        <Link href="/user/bookshelf/yourshelf">Your Shelf</Link>
        <Link href="/user/bookshelf/general">General</Link>
        <Link href="/user/bookshelf/history">History</Link>
        <Link href="/user/bookshelf/technologyandsciences">
          Technology & Sciences
        </Link>
        <Link href="/user/bookshelf/literature">Literature</Link>
        <Link href="/user/bookshelf/art">Art</Link>
        <Link href="/user/bookshelf/nuturalsciences">Nutural Sciences</Link>
        <Link href="/user/bookshelf/language">Language</Link>
        <Link href="/user/bookshelf/socialsciences">Social Sciences</Link>
        <Link href="/user/bookshelf/philosophy">Philosophy</Link>
        <Link href="/user/bookshelf/religion">Religion</Link>
      </div>
    </nav>
  );
}
