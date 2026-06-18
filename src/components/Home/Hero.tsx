import Link from 'next/link'
import Icon from '../ui/Icon'
import { ArrowRight } from 'lucide-react'

const Hero = () => {
  return (
    <section className='hero'>
       <div>
          <span className='bg-primary px-4 py-2 rounded-full font-bold text-surface '>Nouveautes 2026</span>
          <h1 className="text-surface mt-10 text-3xl sm:text-5xl">Discover our <span className="text-primary block">collection</span></h1>
          <p className='text-ink-muted mb-10'>Premium tech products, curated for you.</p>

          <Link href="/products" className='text-surface text-lg border border-surface px-4 py-2 rounded-lg flex items-center w-fit'>
            Shop Now 
            <Icon icon={ArrowRight}/>
          </Link>
       </div>
    </section>
  )
}

export default Hero
