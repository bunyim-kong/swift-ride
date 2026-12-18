import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-stone-200 bg-white">
      <nav className="mx-auto flex min-h-16 max-w-6xl items-center justify-between px-4">

        <Link href="/" className="text-xl font-bold text-teal-700">
          Swift Ride
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/user" className="hover:text-teal-600">
            Home
          </Link>

          <Link href="/user/booking" className="hover:text-teal-600">
            My Bookings
          </Link>

          <Link href="/user/profile" className="hover:text-teal-600">
            Profile
          </Link>
        </div>

      </nav>
      
    </header>
  );
}

