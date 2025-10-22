import type { Contact } from "@/app/page"
import ContactCard from "./ContactCard"
import Skeleton from "./Skeleton"
import EmptyState from "./EmptyState"

interface ContactListProps {
  contacts: Contact[]
  loading: boolean
}

export default function ContactList({ contacts, loading }: ContactListProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} />
        ))}
      </div>
    )
  }

  if (contacts.length === 0) {
    return <EmptyState />
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {contacts.map((contact) => (
        <ContactCard key={contact.id} contact={contact} />
      ))}
    </div>
  )
}
