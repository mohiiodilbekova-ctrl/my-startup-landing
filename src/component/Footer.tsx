import { Separator } from "@/components/ui/separator"

export default function Footer() {
  return (
    <footer className="py-8 px-8">
      <Separator className="mb-6" />
      <p className="text-center text-sm text-gray-500">
        © 2026 MyStartup. All rights reserved.
      </p>
    </footer>
  )
}