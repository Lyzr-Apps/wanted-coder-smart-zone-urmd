import { Navbar } from './sections/Navbar'
import { Footer } from './sections/Footer'
import { WantedPoster } from './sections/WantedPoster'

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <WantedPoster />
      </main>
      <Footer />
    </div>
  )
}
