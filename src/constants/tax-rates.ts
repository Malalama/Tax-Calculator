import type { ActivityType } from "@/types/tax"

export const ACTIVITY_LABELS: Record<ActivityType, string> = {
  bic_vente: "Vente de marchandises (BIC)",
  bic_service: "Prestations de services (BIC)",
  bnc: "Professions libérales (BNC)",
}

// Taux de cotisations sociales 2025
export const COTISATIONS_SOCIALES_RATES: Record<ActivityType, number> = {
  bic_vente: 12.3,
  bic_service: 21.2,
  bnc: 23.1,
}

// Taux ACRE (première année - 50% de réduction)
export const ACRE_COTISATIONS_RATES: Record<ActivityType, number> = {
  bic_vente: 6.2,
  bic_service: 10.6,
  bnc: 11.6,
}

// Versement libératoire de l'impôt sur le revenu
export const VERSEMENT_LIBERATOIRE_RATES: Record<ActivityType, number> = {
  bic_vente: 1.0,
  bic_service: 1.7,
  bnc: 2.2,
}

// Contribution à la formation professionnelle (CFP)
export const CFP_RATES: Record<ActivityType, number> = {
  bic_vente: 0.1,
  bic_service: 0.2,
  bnc: 0.2,
}

// Taxe pour frais de chambre consulaire (TFC)
export const TFC_RATES: Record<ActivityType, number> = {
  bic_vente: 0.015,
  bic_service: 0.044,
  bnc: 0,
}

// Plafonds de chiffre d'affaires
export const PLAFOND_CA: Record<ActivityType, number> = {
  bic_vente: 188_700,
  bic_service: 77_700,
  bnc: 77_700,
}

// Seuils de franchise en base de TVA
export const SEUIL_TVA: Record<ActivityType, number> = {
  bic_vente: 91_900,
  bic_service: 36_800,
  bnc: 36_800,
}

// Seuils majorés de TVA
export const SEUIL_TVA_MAJORE: Record<ActivityType, number> = {
  bic_vente: 101_000,
  bic_service: 39_100,
  bnc: 39_100,
}

export const TVA_RATES = [
  { value: 20, label: "20% (taux normal)" },
  { value: 10, label: "10% (taux intermédiaire)" },
  { value: 5.5, label: "5,5% (taux réduit)" },
  { value: 2.1, label: "2,1% (taux super réduit)" },
]
