import { Navbar } from '../sections/Navbar'
import { Footer } from '../sections/Footer'
import { TipLine } from '../sections/TipLine'

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <TipLine />
      </main>
      <Footer />
    </div>
  )
}
