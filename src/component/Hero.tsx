import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="text-center py-20 px-6">
      <h2 className="text-4xl font-bold mb-4">
        Build Your Startup Faster 🚀
      </h2>

      <p className="text-gray-600 mb-6 max-w-xl mx-auto">
        Simple landing page built with React, Vite and shadcn/ui.
      </p>

      <Button size="lg">Start Now</Button>
    </section>
  )
}