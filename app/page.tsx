"use client"

import { useState, useEffect, useMemo } from "react"
import SearchBar from "@/components/SearchBar"
import FilterBar from "@/components/FilterBar"
import ContactList from "@/components/ContactList"
import ErrorNotice from "@/components/ErrorNotice"
import ScrollToTop from "@/components/ScrollToTop"
import { ThemeToggle } from "@/components/ThemeToggle"

export interface Contact {
  id: number
  name: string
  email: string
  phone: string
  website: string
  company: {
    name: string
  }
  address: {
    city: string
  }
}

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCompany, setSelectedCompany] = useState("all")
  const [selectedCity, setSelectedCity] = useState("all")

  const fetchContacts = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users")
      if (!response.ok) {
        throw new Error("Failed to fetch contacts")
      }
      const data = await response.json()
      setContacts(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchContacts()
  }, [])

  // Extract unique companies and cities for filters
  const companies = useMemo(() => {
    const uniqueCompanies = Array.from(new Set(contacts.map((c) => c.company.name))).sort()
    return uniqueCompanies
  }, [contacts])

  const cities = useMemo(() => {
    const uniqueCities = Array.from(new Set(contacts.map((c) => c.address.city))).sort()
    return uniqueCities
  }, [contacts])

  // Filter contacts based on search and filters
  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      // Search filter
      const searchLower = searchQuery.toLowerCase()
      const matchesSearch =
        searchQuery === "" ||
        contact.name.toLowerCase().includes(searchLower) ||
        contact.email.toLowerCase().includes(searchLower) ||
        contact.company.name.toLowerCase().includes(searchLower)

      // Company filter
      const matchesCompany = selectedCompany === "all" || contact.company.name === selectedCompany

      // City filter
      const matchesCity = selectedCity === "all" || contact.address.city === selectedCity

      return matchesSearch && matchesCompany && matchesCity
    })
  }, [contacts, searchQuery, selectedCompany, selectedCity])

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <header className="flex items-center justify-between">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground flex-1 text-center">
              Contacts Directory
            </h1>
            <ThemeToggle />
          </header>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <main>
          {error ? (
            <ErrorNotice message={error} onRetry={fetchContacts} />
          ) : (
            <>
              <div className="flex gap-4 flex-col lg:flex-row lg:items-center mb-8">
                <SearchBar value={searchQuery} onChange={setSearchQuery} onClear={() => setSearchQuery("")} />
                <FilterBar
                  companies={companies}
                  cities={cities}
                  selectedCompany={selectedCompany}
                  selectedCity={selectedCity}
                  onCompanyChange={setSelectedCompany}
                  onCityChange={setSelectedCity}
                />
              </div>

              <ContactList contacts={filteredContacts} loading={loading} />
            </>
          )}
        </main>
      </div>
      <ScrollToTop />
    </div>
  )
}
