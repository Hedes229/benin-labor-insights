"""Contrôles qualité du tableau départemental ERI-ESI 2018. Requires pandas."""
from pathlib import Path
import pandas as pd

path = Path(__file__).resolve().parents[1] / "data/processed/eri_esi_2018_departements.csv"
df = pd.read_csv(path)
required = {
    "department", "year", "unemployment_bit_pct",
    "underemployment_plus_unemployment_pct", "labor_underutilization_pct", "source"
}
missing = required - set(df.columns)
if missing:
    raise SystemExit(f"Colonnes manquantes : {sorted(missing)}")
if df["department"].duplicated().any():
    raise SystemExit("Départements en double détectés")
if len(df) != 12:
    raise SystemExit(f"Nombre de départements inattendu : {len(df)}")
if not (df["year"] == 2018).all():
    raise SystemExit("Année de référence inattendue")
for col in ["unemployment_bit_pct", "underemployment_plus_unemployment_pct", "labor_underutilization_pct"]:
    if df[col].isna().any() or not df[col].between(0, 100).all():
        raise SystemExit(f"Valeurs invalides dans {col}")
print(f"OK : {len(df)} départements ERI-ESI 2018 ; contrôles de schéma et de plages réussis.")
