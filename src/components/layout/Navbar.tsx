import Link from "next/link"
import CartButton from "../ui/CartButton"
import { Theme } from "./Theme"


const Navbar = () => {
  return (
    <header>
      <div className="logo">
        <h1>Shop<span className="text-primary">Easy</span></h1>
      </div>
      
      <div className="flex items-center gap-5">
        <nav>
          <Link className="link" href='/'>Home</Link>
          <Link className="link" href='/products'>Products</Link>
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
