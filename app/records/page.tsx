import { Navbar } from '../sections/Navbar'
import { Footer } from '../sections/Footer'
import { CriminalRecords } from '../sections/CriminalRecords'

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <CriminalRecords />
      </main>
      <Footer />
    </div>
  )
}
