import type { TaxConfig, TaxBreakdown } from "@/types/tax"
import {
  COTISATIONS_SOCIALES_RATES,
  ACRE_COTISATIONS_RATES,
  VERSEMENT_LIBERATOIRE_RATES,
  CFP_RATES,
  TFC_RATES,
  PLAFOND_CA,
  SEUIL_TVA,
  SEUIL_TVA_MAJORE,
} from "@/constants/tax-rates"

export function calculateTaxes(config: TaxConfig): TaxBreakdown {
  const { activityType, chiffreAffaires, versementLiberatoire, acreExoneration, purchases } = config

  // Cotisations sociales
  const cotisationsRate = acreExoneration
    ? ACRE_COTISATIONS_RATES[activityType]
    : COTISATIONS_SOCIALES_RATES[activityType]
  const cotisationsSociales = chiffreAffaires * (cotisationsRate / 100)

  // Contribution formation professionnelle
  const cfpRate = CFP_RATES[activityType]
  const contributionFormation = chiffreAffaires * (cfpRate / 100)

  // Taxe chambre consulaire
  const tfcRate = TFC_RATES[activityType]
  const taxeChambreConsulaire = chiffreAffaires * (tfcRate / 100)

  // Versement libératoire
  const vlRate = versementLiberatoire ? VERSEMENT_LIBERATOIRE_RATES[activityType] : 0
  const vlAmount = chiffreAffaires * (vlRate / 100)

  // Total charges
  const totalCharges = cotisationsSociales + contributionFormation + taxeChambreConsulaire + vlAmount
  const totalChargesRate = chiffreAffaires > 0 ? (totalCharges / chiffreAffaires) * 100 : 0

  // Revenu net
  const revenuNet = chiffreAffaires - totalCharges
  const revenuNetRate = chiffreAffaires > 0 ? (revenuNet / chiffreAffaires) * 100 : 0

  // TVA
  const seuilTva = SEUIL_TVA[activityType]
  const seuilTvaMajore = SEUIL_TVA_MAJORE[activityType]
  const isAssujettTva = chiffreAffaires > seuilTva

  let tvaCollectee = 0
  let tvaDeductible = 0

  if (isAssujettTva) {
    // La TVA est collectée sur le CA (on considère que le CA déclaré est HT)
    tvaCollectee = chiffreAffaires * 0.2

    // TVA déductible sur les achats
    tvaDeductible = purchases.reduce((sum, purchase) => {
      const ht = purchase.amountTTC / (1 + purchase.tvaRate / 100)
      return sum + (purchase.amountTTC - ht)
    }, 0)
  }

  const tvaNette = tvaCollectee - tvaDeductible

  return {
    cotisationsSociales,
    cotisationsSocialesRate: cotisationsRate,
    contributionFormation,
    contributionFormationRate: cfpRate,
    taxeChambreConsulaire,
    taxeChambreConsulaireRate: tfcRate,
    versementLiberatoire: vlAmount,
    versementLiberatoireRate: vlRate,
    totalCharges,
    totalChargesRate,
    revenuNet,
    revenuNetRate,
    tvaCollectee,
    tvaDeductible,
    tvaNette,
    seuilTva,
    seuilTvaMajore,
    isAssujettTva,
    plafondCA: PLAFOND_CA[activityType],
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
  }).format(amount)
}

export function formatPercent(rate: number): string {
  return `${rate.toFixed(2).replace(".", ",")} %`
}
