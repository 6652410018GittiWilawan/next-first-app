import Link from "next/link";
export default function NavBarMain() {
  return (
    <div className='flex justify-center gap-4 bg-amber-300 py-5'>
        <Link className="hover:font-bold" href="/">HOME</Link>
        <Link className="hover:font-bold" href="/about">ABOUT</Link>
        <Link className="hover:font-bold" href="/contract1">CONTACT</Link>
        <Link className="hover:font-bold" href="/faculty/artandsci">ArtsANDSci</Link>
    </div>
  )
}
