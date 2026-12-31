"""Regenera src/data/vehicle-catalog.json desde VehiclesDB (CC-BY 4.0), sin motocicletas.

Uso: python3 scripts/build-vehicle-catalog.py ruta/a/vehiclesdb
"""
import csv, json, sys
from pathlib import Path

KINDS = {"car", "van", "truck", "bus"}  # "motorcycle" y "moped" quedan fuera
MOTORCYCLE_MAKES = {"Kawasaki"}  # sus únicos registros "van/truck" son cuadraciclos utilitarios

src = Path(sys.argv[1])
makes: dict[str, dict[str, str]] = {}
with open(src / "dist/vehicles.csv", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        if row["kind"] in KINDS and row["make_name"] not in MOTORCYCLE_MAKES:
            models = makes.setdefault(row["make_name"], {})
            models.setdefault(row["model_name"].casefold(), row["model_name"])

catalog = {
    "version": (src / "VERSION").read_text().strip(),
    "makes": {m: sorted(makes[m].values(), key=str.casefold) for m in sorted(makes, key=str.casefold)},
}
Path("src/data/vehicle-catalog.json").write_text(
    json.dumps(catalog, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
)
print(len(catalog["makes"]), "marcas,", sum(map(len, catalog["makes"].values())), "modelos")
