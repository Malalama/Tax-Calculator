import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { formatCurrency } from "@/lib/tax-calculator"

interface RevenueInputProps {
  value: number
  onChange: (value: number) => void
  plafondCA: number
}

export function RevenueInput({ value, onChange, plafondCA }: RevenueInputProps) {
  const isOverLimit = value > plafondCA

  return (
    <div className="space-y-2">
      <Label htmlFor="ca">Chiffre d'affaires annuel (HT)</Label>
      <Input
        id="ca"
        type="number"
        min={0}
        step={100}
        value={value || ""}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        placeholder="Entrez votre CA annuel"
        className={isOverLimit ? "border-destructive" : ""}
      />
      {isOverLimit && (
        <p className="text-sm text-destructive">
          Attention : votre CA dépasse le plafond de {formatCurrency(plafondCA)} pour ce type d'activité.
          Vous risquez de perdre le statut d'auto-entrepreneur.
        </p>
      )}
    </div>
  )
}
