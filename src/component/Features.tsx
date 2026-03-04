import { Card, CardContent } from "@/components/ui/card"

export default function Features() {
  return (
    <section className="py-16 px-8 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-10">
        Our Features
      </h2>

      <div className="grid md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-2">Fast</h3>
            <p>Lightning fast performance with modern tools.</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-2">Simple</h3>
            <p>Easy to use and beginner friendly structure.</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-2">Modern</h3>
            <p>Clean and professional design system.</p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}