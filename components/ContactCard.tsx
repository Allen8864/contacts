import type { Contact } from "@/app/page"
import { Mail, Phone, Globe, Building2, MapPin } from "lucide-react"

interface ContactCardProps {
  contact: Contact
}

// Generate initials from name
function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

// Generate a consistent gradient based on name
function getGradient(name: string): string {
  const gradients = [
    "from-[#c17a5f] to-[#a86a52]",
    "from-[#7a9b7e] to-[#5f8563]",
    "from-[#b89968] to-[#9d7f52]",
    "from-[#8b9d8f] to-[#6d8571]",
    "from-[#d4a574] to-[#b88d5f]",
    "from-[#6b8e7d] to-[#527563]",
    "from-[#a88b6f] to-[#8d7359]",
    "from-[#9aad9e] to-[#7d9481]",
  ]
  const index = name.charCodeAt(0) % gradients.length
  return gradients[index]
}

export default function ContactCard({ contact }: ContactCardProps) {
  const initials = getInitials(contact.name)
  const gradient = getGradient(contact.name)

  return (
    <article className="group bg-card rounded-xl shadow-sm border border-border p-6 hover:shadow-lg hover:border-primary/20 hover:-translate-y-1 transition-all duration-300">
      <div className="flex justify-center mb-4">
        <div
          className={`w-20 h-20 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-bold text-2xl shadow-md ring-2 ring-background group-hover:scale-105 transition-transform duration-300`}
          aria-hidden="true"
        >
          {initials}
        </div>
      </div>

      <h2 className="text-xl font-bold leading-tight truncate text-center mb-1 text-card-foreground">{contact.name}</h2>

      <div className="space-y-3 mt-4">
        <div className="flex items-start gap-3">
          <Mail size={18} className="text-muted-foreground mt-0.5 flex-shrink-0" aria-hidden="true" />
          <a
            href={`mailto:${contact.email}`}
            className="text-sm text-muted-foreground hover:text-primary break-all focus:outline-none focus:ring-2 focus:ring-ring rounded transition-colors"
          >
            {contact.email}
          </a>
        </div>

        <div className="flex items-start gap-3">
          <Phone size={18} className="text-muted-foreground mt-0.5 flex-shrink-0" aria-hidden="true" />
          <a
            href={`tel:${contact.phone}`}
            className="text-sm text-muted-foreground hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring rounded transition-colors"
          >
            {contact.phone}
          </a>
        </div>

        <div className="flex items-start gap-3">
          <Globe size={18} className="text-muted-foreground mt-0.5 flex-shrink-0" aria-hidden="true" />
          <a
            href={`https://${contact.website}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-primary truncate focus:outline-none focus:ring-2 focus:ring-ring rounded transition-colors"
          >
            {contact.website}
          </a>
        </div>
      </div>

      <div className="mt-5 pt-5 border-t border-border space-y-3">
        <div className="flex items-center gap-2">
          <Building2 size={16} className="text-muted-foreground flex-shrink-0" aria-hidden="true" />
          <span className="inline-block text-sm px-3 py-1.5 rounded-lg text-secondary-foreground font-medium truncate bg-secondary">
            {contact.company.name}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-muted-foreground flex-shrink-0" aria-hidden="true" />
          <span className="text-sm text-muted-foreground font-medium truncate">{contact.address.city}</span>
        </div>
      </div>
    </article>
  )
}
