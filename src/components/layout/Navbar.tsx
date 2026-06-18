import Link from "next/link"
import CartButton from "../ui/CartButton"
import { Theme } from "./Theme"


const Navbar = () => {
  return (
    <header>
      <Link className="logo" href='/'>
        <h1>Shop<span className="text-primary">Easy</span></h1>
      </Link>

      <div className="flex items-center gap-3 sm:gap-5">
        <nav>
          <Link className="link max-sm:hidden" href='/'>Home</Link>
          <Link className="link max-sm:hidden" href='/products'>Products</Link>
          <Link href='/cart'>
            <CartButton />
          </Link>
        </nav>

        <Theme/>
      </div>
    </header>
  )
}

export default Navbar
