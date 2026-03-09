import { useState } from "react"
import type { Purchase } from "@/types/tax"
import { TVA_RATES } from "@/constants/tax-rates"
import { formatCurrency } from "@/lib/tax-calculator"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Plus, Trash2 } from "lucide-react"

interface PurchaseListProps {
  purchases: Purchase[]
  onAdd: (purchase: Omit<Purchase, "id">) => void
  onRemove: (id: string) => void
  isAssujettTva: boolean
}

export function PurchaseList({ purchases, onAdd, onRemove, isAssujettTva }: PurchaseListProps) {
  const [description, setDescription] = useState("")
  const [amountTTC, setAmountTTC] = useState("")
  const [tvaRate, setTvaRate] = useState("20")

  function handleAdd() {
    const amount = parseFloat(amountTTC)
    if (!description.trim() || isNaN(amount) || amount <= 0) return

    onAdd({
      description: description.trim(),
      amountTTC: amount,
      tvaRate: parseFloat(tvaRate),
    })

    setDescription("")
    setAmountTTC("")
  }

  const totalTTC = purchases.reduce((sum, p) => sum + p.amountTTC, 0)
  const totalTVA = purchases.reduce((sum, p) => {
    const ht = p.amountTTC / (1 + p.tvaRate / 100)
    return sum + (p.amountTTC - ht)
  }, 0)

  return (
    <div className="space-y-4">
      {!isAssujettTva && (
        <p className="text-sm text-muted-foreground">
          Vous n'êtes pas assujetti à la TVA (franchise en base). Les achats sont enregistrés à titre
          informatif mais la TVA n'est pas déductible.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto_auto] gap-2 items-end">
        <div className="space-y-1">
          <Label htmlFor="purchase-desc">Description</Label>
          <Input
            id="purchase-desc"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Ex: Ordinateur portable"
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="purchase-amount">Montant TTC</Label>
          <Input
            id="purchase-amount"
            type="number"
            min={0}
            step={0.01}
            value={amountTTC}
            onChange={(e) => setAmountTTC(e.target.value)}
            placeholder="0,00 €"
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="purchase-tva">Taux TVA</Label>
          <Select value={tvaRate} onValueChange={(v) => v && setTvaRate(v)}>
            <SelectTrigger id="purchase-tva" className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TVA_RATES.map((rate) => (
                <SelectItem key={rate.value} value={String(rate.value)}>
                  {rate.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleAdd} size="icon" className="shrink-0">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {purchases.length > 0 && (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">TTC</TableHead>
              <TableHead className="text-right">TVA</TableHead>
              <TableHead className="w-10" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {purchases.map((purchase) => {
              const ht = purchase.amountTTC / (1 + purchase.tvaRate / 100)
              const tva = purchase.amountTTC - ht
              return (
                <TableRow key={purchase.id}>
                  <TableCell>{purchase.description}</TableCell>
                  <TableCell className="text-right">{formatCurrency(purchase.amountTTC)}</TableCell>
                  <TableCell className="text-right">{formatCurrency(tva)}</TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => onRemove(purchase.id)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })}
            <TableRow className="font-semibold">
              <TableCell>Total</TableCell>
              <TableCell className="text-right">{formatCurrency(totalTTC)}</TableCell>
              <TableCell className="text-right">{formatCurrency(totalTVA)}</TableCell>
              <TableCell />
            </TableRow>
          </TableBody>
        </Table>
      )}
    </div>
  )
}
