import { FormEvent, ReactNode, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Hash, MessageCircle, Pencil, Search, Car } from "lucide-react";
import Combobox from "@/components/Combobox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CATEGORIES } from "@/lib/categories";
import { CONTACTS, waLink } from "@/lib/contacts";
import {
  FieldErrors,
  VehicleRequest,
  checkPartNumber,
  partBody,
  validateVehicleRequest,
  vehicleBody,
  withGreeting,
} from "@/lib/quote";
import { COMMON_MAKES, VehicleCatalog, loadVehicleCatalog } from "@/lib/vehicle-catalog";

const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: currentYear + 2 - 1970 }, (_, i) => String(currentYear + 1 - i));

const EMPTY: VehicleRequest = { brand: "", model: "", year: "", part: "", engine: "", vin: "" };

const Field = ({
  id,
  label,
  required,
  error,
  hint,
  children,
  className,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) => (
  <div className={className}>
    <Label htmlFor={id} className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
      {label}
      {required && <span className="text-primary"> *</span>}
    </Label>
    {children}
    {error ? (
      <p id={`${id}-msg`} role="alert" className="mt-2 flex items-center gap-2 text-xs font-medium text-primary">
        <AlertCircle size={13} />
        {error}
      </p>
    ) : (
      hint && (
        <p id={`${id}-msg`} className="mt-2 text-xs text-muted-foreground">
          {hint}
        </p>
      )
    )}
  </div>
);

const Ready = ({ message, onEdit, onSend }: { message: string; onEdit: () => void; onSend: () => void }) => (
  <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} role="status">
    <div className="flex items-center gap-4 mb-4">
      <CheckCircle2 className="text-primary shrink-0" size={28} />
      <h3 className="font-display text-3xl tracking-wide text-foreground">Tu solicitud está lista</h3>
    </div>
    <p className="text-sm text-muted-foreground mb-4">
      Todavía no se ha enviado. Elegí a quién escribirle y tocá enviar en WhatsApp.
    </p>
    <pre className="whitespace-pre-wrap break-words nested-control border border-border bg-muted p-4 font-body text-sm text-foreground mb-2">
      {message}
    </pre>
    <p className="text-xs text-muted-foreground mb-4">
      El saludo inicial se ajusta según a quién le escribas.
    </p>
    <div className="grid gap-4 sm:grid-cols-2">
      {CONTACTS.map((c) => (
        <a
          key={c.id}
          href={waLink(c.phone, withGreeting(c.name, message))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onSend}
          className="inline-flex items-center justify-center gap-2 nested-control bg-primary px-4 py-4 font-semibold text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-all"
        >
          <MessageCircle size={18} />
          Enviar a {c.name}
        </a>
      ))}
    </div>
    <button
      type="button"
      onClick={onEdit}
      className="mt-4 w-full inline-flex items-center justify-center gap-2 nested-control bg-surface-dark px-4 py-4 text-sm font-semibold hover:opacity-90 active:scale-[0.98] transition-all"
    >
      <Pencil size={14} />
      Editar o hacer nueva solicitud
    </button>
  </motion.div>
);

const submitClass =
  "w-full inline-flex items-center justify-center gap-2 nested-control bg-primary px-6 py-4 text-base font-semibold text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-all";

const PartsSearch = () => {
  const [params, setParams] = useSearchParams();
  const mode = params.get("modo") === "parte" ? "parte" : "vehiculo";
  const category = CATEGORIES.find((c) => c.id === params.get("categoria"));

  const [catalog, setCatalog] = useState<VehicleCatalog | null>(null);
  const [catalogFailed, setCatalogFailed] = useState(false);
  const [manual, setManual] = useState(false);
  const [form, setForm] = useState<VehicleRequest>(EMPTY);
  const [errors, setErrors] = useState<FieldErrors<VehicleRequest>>({});
  const [partNumber, setPartNumber] = useState("");
  const [partVehicle, setPartVehicle] = useState("");
  const [partTouched, setPartTouched] = useState(false);
  const [ready, setReady] = useState<string | null>(null);

  useEffect(() => {
    loadVehicleCatalog()
      .then(setCatalog)
      .catch(() => {
        setCatalogFailed(true);
        setManual(true);
      });
  }, []);

  // Si cambia la categoría elegida, la confirmación anterior ya no vale.
  useEffect(() => setReady(null), [category?.id]);

  const makeGroups = useMemo(() => {
    if (!catalog) return [];
    const common = COMMON_MAKES.filter((m) => catalog.makes[m]);
    return [
      { heading: "Más comunes", options: common },
      { heading: "Todas las marcas", options: Object.keys(catalog.makes).filter((m) => !common.includes(m)) },
    ];
  }, [catalog]);

  const models = catalog?.makes[form.brand] ?? [];

  const set = (key: keyof VehicleRequest, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const chooseBrand = (brand: string) => {
    setForm((f) => ({ ...f, brand, model: "" }));
    setErrors((e) => ({ ...e, brand: undefined, model: undefined }));
  };

  const setParam = (key: string, value: string | null) =>
    setParams(
      (previous) => {
        const next = new URLSearchParams(previous);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );

  const toggleManual = (value: boolean) => {
    setManual(value);
    chooseBrand("");
  };

  const submitVehicle = (e: FormEvent) => {
    e.preventDefault();
    const found = validateVehicleRequest(form);
    setErrors(found);
    const first = (["brand", "model", "year", "part"] as const).find((k) => found[k]);
    if (first) {
      document.getElementById(`search-${first}`)?.focus();
      return;
    }
    setReady(vehicleBody({ ...form, category: category?.name }));
  };

  const partError = checkPartNumber(partNumber);
  const submitPart = (e: FormEvent) => {
    e.preventDefault();
    setPartTouched(true);
    if (partError) {
      document.getElementById("search-part-number")?.focus();
      return;
    }
    setReady(partBody({ partNumber, vehicle: partVehicle }));
  };

  const described = (id: string, shown: boolean) => (shown ? `${id}-msg` : undefined);

  const resetRequest = () => {
    setReady(null);
    setForm(EMPTY);
    setErrors({});
    setPartNumber("");
    setPartVehicle("");
    setPartTouched(false);
    setManual(catalogFailed);
    setParam("categoria", null);
  };

  return (
    <div id="buscador" className="surface-card border border-border bg-card shadow-card overflow-hidden">
      <div className="h-1 bg-primary" />
      <div className="surface-inset">
        {ready ? (
          <Ready message={ready} onEdit={() => setReady(null)} onSend={resetRequest} />
        ) : (
          <>
            <h2 className="font-display text-3xl tracking-wide text-foreground mb-4">Buscar mi repuesto</h2>
            <Tabs value={mode} onValueChange={(v) => setParam("modo", v === "parte" ? "parte" : null)}>
              <TabsList className="surface-tabs grid w-full grid-cols-2 h-auto mb-4">
                <TabsTrigger value="vehiculo" className="min-h-12 gap-2 px-2 py-2 text-xs sm:text-sm whitespace-normal data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Car size={16} />
                  Por vehículo
                </TabsTrigger>
                <TabsTrigger value="parte" className="min-h-12 gap-2 px-2 py-2 text-xs sm:text-sm whitespace-normal data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <Hash size={16} />
                  Por número de parte
                </TabsTrigger>
              </TabsList>

              <TabsContent value="vehiculo">
                <form onSubmit={submitVehicle} noValidate className="space-y-4">
                  {!catalog && !catalogFailed && (
                    <p role="status" className="text-xs text-muted-foreground">Cargando catálogo de vehículos…</p>
                  )}
                  {catalogFailed && (
                    <p role="alert" className="text-xs font-medium text-primary">
                      No pudimos cargar el catálogo. Escribí tu vehículo a mano.
                    </p>
                  )}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field id="search-brand" label="Marca" required error={errors.brand}>
                      {manual ? (
                        <Input
                          id="search-brand"
                          className="h-12"
                          value={form.brand}
                          maxLength={40}
                          placeholder="Ej.: Toyota"
                          aria-invalid={!!errors.brand}
                          aria-describedby={described("search-brand", !!errors.brand)}
                          onChange={(e) => set("brand", e.target.value)}
                        />
                      ) : (
                        <Combobox
                          id="search-brand"
                          value={form.brand}
                          onChange={chooseBrand}
                          groups={makeGroups}
                          loading={!catalog}
                          placeholder="Elegí la marca"
                          searchPlaceholder="Buscar marca…"
                          invalid={!!errors.brand}
                          describedBy={described("search-brand", !!errors.brand)}
                          onManual={() => toggleManual(true)}
                        />
                      )}
                    </Field>
                    <Field
                      id="search-model"
                      label="Modelo"
                      required
                      error={errors.model}
                      hint={
                        manual
                          ? undefined
                          : form.brand
                            ? `${models.length} modelos de ${form.brand}`
                            : "Elegí primero la marca"
                      }
                    >
                      {manual ? (
                        <Input
                          id="search-model"
                          className="h-12"
                          value={form.model}
                          maxLength={60}
                          placeholder="Ej.: Hilux"
                          aria-invalid={!!errors.model}
                          aria-describedby={described("search-model", !!errors.model)}
                          onChange={(e) => set("model", e.target.value)}
                        />
                      ) : (
                        <Combobox
                          key={form.brand}
                          id="search-model"
                          value={form.model}
                          onChange={(v) => set("model", v)}
                          groups={[{ options: models }]}
                          disabled={!form.brand}
                          placeholder="Elegí el modelo"
                          searchPlaceholder="Buscar modelo…"
                          invalid={!!errors.model}
                          describedBy="search-model-msg"
                          onManual={() => {
                            setManual(true);
                            set("model", "");
                          }}
                        />
                      )}
                    </Field>
                    <Field id="search-year" label="Año" required error={errors.year}>
                      <Combobox
                        id="search-year"
                        value={form.year}
                        onChange={(v) => set("year", v)}
                        groups={[{ options: YEARS }]}
                        placeholder="Elegí el año"
                        searchPlaceholder="Buscar año…"
                        invalid={!!errors.year}
                        describedBy={described("search-year", !!errors.year)}
                      />
                    </Field>
                    <Field id="search-engine" label="Motor (opcional)">
                      <Input
                        id="search-engine"
                        className="h-12"
                        value={form.engine}
                        maxLength={40}
                        placeholder="Ej.: 2.4 diésel"
                        onChange={(e) => set("engine", e.target.value)}
                      />
                    </Field>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleManual(!manual)}
                    disabled={catalogFailed}
                    className="text-sm font-medium text-primary hover:underline disabled:hidden"
                  >
                    {manual ? "Volver a elegir de la lista" : "Mi vehículo no está en la lista"}
                  </button>

                  <Field id="search-category" label="Categoría (opcional)">
                    <Select value={category?.id ?? "none"} onValueChange={(v) => setParam("categoria", v === "none" ? null : v)}>
                      <SelectTrigger id="search-category" className="h-12">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">No estoy seguro</SelectItem>
                        {CATEGORIES.map((c) => (
                          <SelectItem key={c.id} value={c.id}>
                            {c.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field id="search-part" label="Repuesto que necesitás o info/detalles del repuesto o el carro a buscar" required error={errors.part}>
                    <Textarea
                      id="search-part"
                      value={form.part}
                      maxLength={300}
                      rows={2}
                      placeholder="Ej.: pastillas de freno delanteras, detalles de la pieza o del carro que buscás"
                      aria-invalid={!!errors.part}
                      aria-describedby={described("search-part", !!errors.part)}
                      onChange={(e) => set("part", e.target.value)}
                    />
                  </Field>
                  <Field id="search-vin" label="Placa/matrícula, VIN o chasis (opcional)" hint="Ayuda a identificar tu vehículo y confirmar que la pieza sea la correcta.">
                    <Input
                      id="search-vin"
                      className="h-12 uppercase placeholder:normal-case"
                      value={form.vin}
                      maxLength={25}
                      placeholder="Está en la tarjeta de circulación"
                      aria-describedby="search-vin-msg"
                      onChange={(e) => set("vin", e.target.value)}
                    />
                  </Field>
                  <button type="submit" className={submitClass}>
                    <Search size={18} />
                    Preparar mi solicitud
                  </button>
                </form>
              </TabsContent>

              <TabsContent value="parte">
                <form onSubmit={submitPart} noValidate className="space-y-4">
                  <Field
                    id="search-part-number"
                    label="Número de parte"
                    required
                    error={partError && (partTouched || partNumber.length >= 4) ? partError : undefined}
                    hint={!partNumber ? "Viene impreso en la pieza o en su empaque." : !partError ? "Formato válido." : "Seguí escribiendo…"}
                  >
                    <Input
                      id="search-part-number"
                      className="h-12 uppercase"
                      value={partNumber}
                      maxLength={40}
                      autoComplete="off"
                      aria-invalid={partTouched && !!partError}
                      aria-describedby="search-part-number-msg"
                      onChange={(e) => setPartNumber(e.target.value)}
                    />
                  </Field>
                  <Field id="search-part-vehicle" label="Vehículo (opcional)">
                    <Input
                      id="search-part-vehicle"
                      className="h-12"
                      value={partVehicle}
                      maxLength={100}
                      placeholder="Marca, modelo y año"
                      onChange={(e) => setPartVehicle(e.target.value)}
                    />
                  </Field>
                  <button type="submit" className={submitClass}>
                    <Search size={18} />
                    Preparar mi solicitud
                  </button>
                </form>
              </TabsContent>
            </Tabs>
          </>
        )}
        <p className="mt-4 text-[11px] text-muted-foreground">
          <a href="https://vehiclesdb.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
            Datos de vehículos por VehiclesDB
          </a>
          {" · "}
          <a href="/vehiclesdb-attribution.txt" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
            Fuentes
          </a>
        </p>
      </div>
    </div>
  );
};

export default PartsSearch;
