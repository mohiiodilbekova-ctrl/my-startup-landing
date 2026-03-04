import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export default function Testimonials() {
  return (
    <section className="py-16 px-8">
      <h2 className="text-3xl font-bold text-center mb-10">
        What Our Users Say
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <Avatar>
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <p>“This startup template is very easy to use!”</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <Avatar>
              <AvatarFallback>SM</AvatarFallback>
            </Avatar>
            <p>“Perfect project for learning React + shadcn.”</p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}