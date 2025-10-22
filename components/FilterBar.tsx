"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { ChevronDown, Check, Building2, MapPin } from "lucide-react"

interface FilterBarProps {
  companies: string[]
  cities: string[]
  selectedCompany: string
  selectedCity: string
  onCompanyChange: (company: string) => void
  onCityChange: (city: string) => void
}

function CustomDropdown({
  label,
  icon: Icon,
  options,
  selectedValue,
  onChange,
  placeholder,
}: {
  label: string
  icon: React.ElementType
  options: string[]
  selectedValue: string
  onChange: (value: string) => void
  placeholder: string
}) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isOpen])

  const displayValue = selectedValue === "all" ? placeholder : selectedValue

  return (
    <div className="relative flex-1 min-w-[200px]" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-12 px-4 rounded-xl bg-card border border-border hover:bg-secondary focus:outline-none transition-all flex items-center justify-between gap-3"
        aria-label={label}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
          <span className={`truncate ${selectedValue === "all" ? "text-muted-foreground" : "text-foreground"}`}>
            {displayValue}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground transition-transform flex-shrink-0 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 w-full min-w-[240px] mt-2 bg-card border border-border rounded-xl shadow-lg overflow-hidden">
          <div className="max-h-64 overflow-y-auto">
            <button
              onClick={() => {
                onChange("all")
                setIsOpen(false)
              }}
              className="w-full px-4 py-3 text-left hover:bg-secondary transition-colors flex items-center justify-between group"
              role="option"
              aria-selected={selectedValue === "all"}
            >
              <span className="text-card-foreground group-hover:text-foreground font-medium">{placeholder}</span>
              {selectedValue === "all" && <Check className="w-4 h-4 text-primary flex-shrink-0" />}
            </button>

            <div className="border-t border-border" />

            {options.map((option) => (
              <button
                key={option}
                onClick={() => {
                  onChange(option)
                  setIsOpen(false)
                }}
                className="w-full px-4 py-3 text-left hover:bg-secondary transition-colors flex items-center justify-between group"
                role="option"
                aria-selected={selectedValue === option}
              >
                <span className="text-card-foreground group-hover:text-foreground">{option}</span>
                {selectedValue === option && <Check className="w-4 h-4 text-primary flex-shrink-0" />}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function FilterBar({
  companies,
  cities,
  selectedCompany,
  selectedCity,
  onCompanyChange,
  onCityChange,
}: FilterBarProps) {
  return (
    <div className="flex gap-3 flex-col sm:flex-row sm:items-center">
      <CustomDropdown
        label="Filter by company"
        icon={Building2}
        options={companies}
        selectedValue={selectedCompany}
        onChange={onCompanyChange}
        placeholder="All companies"
      />

      <CustomDropdown
        label="Filter by city"
        icon={MapPin}
        options={cities}
        selectedValue={selectedCity}
        onChange={onCityChange}
        placeholder="All cities"
      />
    </div>
  )
}
