import { useState, useMemo, useCallback } from "react"
import type { ActivityType, Purchase, TaxConfig, TaxBreakdown } from "@/types/tax"
import { calculateTaxes } from "@/lib/tax-calculator"

export function useTaxCalculator() {
  const [activityType, setActivityType] = useState<ActivityType>("bic_service")
  const [chiffreAffaires, setChiffreAffaires] = useState(0)
  const [versementLiberatoire, setVersementLiberatoire] = useState(false)
  const [acreExoneration, setAcreExoneration] = useState(false)
  const [purchases, setPurchases] = useState<Purchase[]>([])

  const config: TaxConfig = useMemo(
    () => ({
      activityType,
      chiffreAffaires,
      versementLiberatoire,
      acreExoneration,
      purchases,
    }),
    [activityType, chiffreAffaires, versementLiberatoire, acreExoneration, purchases]
  )

  const result: TaxBreakdown = useMemo(() => calculateTaxes(config), [config])

  const addPurchase = useCallback((purchase: Omit<Purchase, "id">) => {
    setPurchases((prev) => [...prev, { ...purchase, id: crypto.randomUUID() }])
  }, [])

  const removePurchase = useCallback((id: string) => {
    setPurchases((prev) => prev.filter((p) => p.id !== id))
  }, [])

  return {
    activityType,
    setActivityType,
    chiffreAffaires,
    setChiffreAffaires,
    versementLiberatoire,
    setVersementLiberatoire,
    acreExoneration,
    setAcreExoneration,
    purchases,
    addPurchase,
    removePurchase,
    result,
  }
}
