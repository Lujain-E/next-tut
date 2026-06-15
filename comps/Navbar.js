import Link from 'next/link'
import Image from 'next/image'

const Navbar = () => {
   return (
      <nav>
         <div className="logo"> 
            <Image src='/download.png' width={100} height={90} />
            <h1>hello lujain</h1>
         </div>
         
         <Link href="/">Home</Link>
         <Link href="/about">About</Link>
         <Link href="/lujain">Lujain</Link>
      </nav>
   );
}

export default Navbar;