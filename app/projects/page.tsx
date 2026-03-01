import { Navbar } from '../sections/Navbar'
import { Footer } from '../sections/Footer'
import { CaseFiles } from '../sections/CaseFiles'

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <CaseFiles />
      </main>
      <Footer />
    </div>
  )
}
