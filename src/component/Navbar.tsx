import { Button } from "@/components/ui/button"

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 shadow-sm">
      <h1 className="text-xl font-bold">MyStartup</h1>

      <div className="space-x-6 hidden md:block">
        <a href="#" className="hover:text-primary">Home</a>
        <a href="#" className="hover:text-primary">Features</a>
      </div>

      <Button>Get Started</Button>
    </nav>
  )
}