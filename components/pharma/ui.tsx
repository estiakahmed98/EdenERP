"use client";
import {
  useId,
  useRef,
  useState,
  type ReactNode,
  type FormEvent,
  type ButtonHTMLAttributes,
  type ComponentProps,
} from "react";
import { useFormatter, useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Download,
  FilePlus2,
  Pencil,
  Search,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Link } from "@/i18n/navigation";
import { usePharmaStore } from "./store";
import { pharmaRecordHref, type PharmaSlug } from "./registry";
import {
  csvCell,
  recordsOf,
  protectedFields,
  relationships,
  singleRelations,
  type Attachment,
  type Fields,
  type PharmaRecord,
  type Command,
} from "./model";
import css from "./pharma.module.css";
import { nepaliDigits, nepaliNumber, nepaliTimestamp } from "./format";
export { css };
export function usePharma() {
  const t = useTranslations("pages.pharmaApp");
  const locale = useLocale();
  const formatter = useFormatter();
  return {
    t,
    locale,
    ...usePharmaStore(),
    number: (n: number) =>
      locale === "ne" ? nepaliNumber(n) : formatter.number(n, { maximumFractionDigits: 2 }),
    timestamp: (s: string) =>
      locale === "ne" ? nepaliTimestamp(s) : formatter.dateTime(new Date(s), {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Dhaka",
      }),
    percent: (n: number) =>
      locale === "ne" ? nepaliNumber(n / 100, true) :
        formatter.number(n / 100, { style: "percent", maximumFractionDigits: 2 }),
    date: (s: string) =>
      locale === "ne" ? nepaliDigits(s) : formatter.dateTime(new Date(s + "T00:00:00Z"), {
        dateStyle: "medium",
        timeZone: "UTC",
      }),
  };
}
export function PharmaDialogContent(props: ComponentProps<typeof DialogContent>) {
  const { locale } = usePharma();
  return (
    <DialogContent {...props} lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} />
  );
}
export function Button({
  children,
  primary,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { primary?: boolean }) {
  return (
    <button
      type="button"
      {...props}
      className={`${css.button} ${primary ? css.primary : ""} ${props.className ?? ""}`}
    >
      {children}
    </button>
  );
}
export function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  const { t } = usePharma();
  return (
    <label
      className={css.field}
      onInvalid={(event) => {
        const input = event.target;
        if (
          input instanceof HTMLInputElement ||
          input instanceof HTMLTextAreaElement ||
          input instanceof HTMLSelectElement
        )
          input.setCustomValidity(t("error.input"));
      }}
      onInput={(event) => {
        const input = event.target;
        if (
          input instanceof HTMLInputElement ||
          input instanceof HTMLTextAreaElement ||
          input instanceof HTMLSelectElement
        )
          input.setCustomValidity("");
      }}
    >
      <span>{label}</span>
      {children}
      {hint && <small>{hint}</small>}
    </label>
  );
}
export function Panel({
  title,
  children,
  aside,
}: {
  title: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className={css.panel}>
      <div className={css.panelTitle}>
        <h2>{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}
export function Status({ record }: { record: PharmaRecord }) {
  const { t } = usePharma();
  return (
    <span className={css.badge} data-phase={record.phase}>
      {t(`phase.${record.phase}`)}
    </span>
  );
}
export function Note({ children }: { children: ReactNode }) {
  return <p className={css.note}>{children}</p>;
}
export function Feedback() {
  const { t, notice } = usePharma();
  return notice?.error ? (
    <p className={css.error} role="alert">
      {t(`error.${notice.key}`)}
    </p>
  ) : null;
}
export function useRecords(kind: PharmaSlug) {
  const { state } = usePharmaStore();
  const rows = recordsOf(state, kind);
  const query = useSearchParams().get("record");
  const [selection, setSelection] = useState<{
    query: string | null;
    id: string;
  } | null>(null);
  const selected =
    selection?.query === query
      ? selection.id
      : (query ??
        rows.find((r) => ["draft", "quarantined"].includes(r.phase))?.id ??
        rows[0]?.id);
  const select = (id: string) => setSelection({ query, id });
  const record = rows.find((r) => r.id === selected) ?? rows[0];
  return { rows, record, select };
}
export function Picker({
  rows,
  record,
  select,
  label,
}: {
  rows: PharmaRecord[];
  record?: PharmaRecord;
  select: (id: string) => void;
  label?: string;
}) {
  const { t } = usePharma();
  return (
    <Field label={label ?? t("ui.record")}>
      <select value={record?.id ?? ""} onChange={(e) => select(e.target.value)}>
        {rows.map((r) => (
          <option key={r.id} value={r.id}>
            {r.name} · {t(`phase.${r.phase}`)}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function RecordTools({
  kind,
  record,
  onSelect,
}: {
  kind: PharmaSlug;
  record?: PharmaRecord;
  onSelect?: (id: string) => void;
}) {
  const { t, role, run } = usePharma();
  const [editor, setEditor] = useState<"create" | "edit" | null>(null);
  return (
    <>
      <div className={css.recordTools}>
        <Button
          primary
          onClick={() => setEditor("create")}
          disabled={role !== "operator"}
        >
          <FilePlus2 size={14} aria-hidden="true" />
          {t("ui.create")}
        </Button>
        {record && (
          <Button
            onClick={() => setEditor("edit")}
            disabled={
              role !== "operator" ||
              !["draft", "quarantined"].includes(record.phase) ||
              (kind === "batch-records" && Number(record.fields.stage) > 0)
            }
          >
            <Pencil size={14} aria-hidden="true" />
            {t("ui.edit")}
          </Button>
        )}
        {record &&
          ["approved", "released", "closed"].includes(record.phase) && (
            <ReasonAction
              record={record}
              type="amend"
              label="amend"
              disabled={role !== "operator"}
              onDone={onSelect}
            />
          )}
      </div>
      <Dialog
        open={editor !== null}
        onOpenChange={(open) => !open && setEditor(null)}
      >
        <PharmaDialogContent className={css.dialog} closeLabel={t("ui.cancel")}>
          <DialogTitle>
            {t(editor === "edit" ? "ui.edit" : "ui.create")}
          </DialogTitle>
          <DialogDescription>{t("ui.demoForm")}</DialogDescription>
          {editor && (
            <RecordEditor
              key={editor + (record?.id ?? "")}
              kind={kind}
              record={editor === "edit" ? record : undefined}
              close={() => setEditor(null)}
              save={(command) => {
                const id = run(command);
                if (id) {
                  onSelect?.(id);
                  setEditor(null);
                }
              }}
            />
          )}
        </PharmaDialogContent>
      </Dialog>
    </>
  );
}
function RecordEditor({
  kind,
  record,
  close,
  save,
}: {
  kind: PharmaSlug;
  record?: PharmaRecord;
  close: () => void;
  save: (command: Command) => void;
}) {
  const { t, state } = usePharma();
  const fileInput = useRef<HTMLInputElement>(null);
  const [name, setName] = useState(record?.name ?? "");
  const template = record ?? recordsOf(state, kind)[0];
  const [fields, setFields] = useState<Fields>({ ...(template?.fields ?? {}) });
  const [related, setRelated] = useState<string[]>(record?.related ?? []);
  const [files, setFiles] = useState<Attachment[]>(record?.files ?? []);
  const [error, setError] = useState(false);
  const candidates = state.records.filter(
    (r) =>
      r.id !== record?.id &&
      r.phase !== "archived" &&
      relationships[kind]?.includes(r.kind),
  );
  function submit(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 3) {
      setError(true);
      return;
    }
    save(
      record
        ? {
            type: "edit",
            id: record.id,
            version: record.version,
            name,
            fields,
            related,
            files,
          }
        : {
            type: "create",
            kind,
            name,
            fields: Object.fromEntries(
              Object.entries(fields).filter(
                ([key]) =>
                  !protectedFields.includes(
                    key as (typeof protectedFields)[number],
                  ),
              ),
            ),
            related,
            files,
          },
    );
  }
  return (
    <form onSubmit={submit} className={css.editor}>
      <Field label={t("ui.name")}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          minLength={3}
          maxLength={100}
        />
      </Field>
      <div className={css.formGrid}>
        {Object.entries(fields)
          .filter(
            ([key]) =>
              !protectedFields.includes(
                key as (typeof protectedFields)[number],
              ),
          )
          .map(([key, value]) => (
            <Field key={key} label={t(`field.${key}`)}>
              {key === "note" ? (
                <textarea
                  value={String(value)}
                  maxLength={2000}
                  onChange={(e) =>
                    setFields({ ...fields, [key]: e.target.value })
                  }
                />
              ) : (
                <input
                  type={
                    typeof value === "number"
                      ? "number"
                      : key === "date"
                        ? "date"
                        : "text"
                  }
                  step="any"
                  required
                  value={
                    typeof value === "number" && !Number.isFinite(value)
                      ? ""
                      : String(value)
                  }
                  onChange={(e) =>
                    setFields({
                      ...fields,
                      [key]:
                        typeof value === "number"
                          ? e.target.value === ""
                            ? NaN
                            : Number(e.target.value)
                          : e.target.value,
                    })
                  }
                />
              )}
            </Field>
          ))}
      </div>
      {candidates.length > 0 && (
        <fieldset className={css.relations}>
          <legend>{t("ui.linkedRecords")}</legend>
          {candidates.map((r) => (
            <label key={r.id}>
              <input
                type="checkbox"
                checked={related.includes(r.id)}
                onChange={() =>
                  setRelated(
                    related.includes(r.id)
                      ? related.filter((id) => id !== r.id)
                      : [
                          ...related.filter(
                            (id) =>
                              !singleRelations.includes(kind) ||
                              state.records.find((item) => item.id === id)
                                ?.kind !== r.kind,
                          ),
                          r.id,
                        ],
                  )
                }
              />
              <span>
                {t(`pages.${r.kind}.title`)} · {r.name} ·{" "}
                {t(`phase.${r.phase}`)}
              </span>
            </label>
          ))}
        </fieldset>
      )}
      <Field label={t("ui.attachment")} hint={t("ui.metadataOnly")}>
        <input
          ref={fileInput}
          hidden
          type="file"
          accept=".pdf,.png,.jpg,.jpeg,.csv,.xlsx"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file)
              setFiles([
                ...files,
                { name: file.name, size: file.size, type: file.type },
              ]);
          }}
        />
        <Button onClick={() => fileInput.current?.click()}>{t("ui.chooseFile")}</Button>
      </Field>
      {files.map((f, i) => (
        <p key={`${i}:${f.name}`} className={css.file}>
          {f.name}
          <button
            type="button"
            aria-label={t("ui.remove")}
            onClick={() => setFiles(files.filter((_, j) => i !== j))}
          >
            <X size={14} />
          </button>
        </p>
      ))}
      <Feedback />
      {error && <p role="alert">{t("error.input")}</p>}
      <div className={css.actions}>
        <Button onClick={close}>{t("ui.cancel")}</Button>
        <Button type="submit" primary>
          {t("ui.save")}
        </Button>
      </div>
    </form>
  );
}
export function ReasonAction({
  record,
  type,
  label,
  disabled,
  onDone,
}: {
  record: PharmaRecord;
  type:
    | "submit"
    | "approve"
    | "amend"
    | "archive"
    | "advance"
    | "release"
    | "close"
    | "effectiveness"
    | "custody";
  label: string;
  disabled?: boolean;
  onDone?: (id: string) => void;
}) {
  const { t, run } = usePharma();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  return (
    <>
      <Button onClick={() => setOpen(true)} disabled={disabled}>
        {t(`ui.${label}`)}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <PharmaDialogContent className={css.dialog} closeLabel={t("ui.cancel")}>
          <DialogTitle>{t(`ui.${label}`)}</DialogTitle>
          <DialogDescription>{t("ui.reviewReason")}</DialogDescription>
          <form
            className={css.editor}
            onSubmit={(e) => {
              e.preventDefault();
              const id = run({
                type,
                id: record.id,
                version: record.version,
                reason,
              });
              if (id) {
                setOpen(false);
                setReason("");
                onDone?.(id);
              }
            }}
          >
            <Feedback />
            <Field label={t("ui.reason")}>
              <textarea
                required
                minLength={3}
                maxLength={2000}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </Field>
            <div className={css.actions}>
              <Button onClick={() => setOpen(false)}>{t("ui.cancel")}</Button>
              <Button primary type="submit">
                {t("ui.confirmDemo")}
              </Button>
            </div>
          </form>
        </PharmaDialogContent>
      </Dialog>
    </>
  );
}
export function ReviewActions({ record }: { record: PharmaRecord }) {
  const { t, role, number } = usePharma();
  return (
    <div className={css.reviewBar}>
      <Status record={record} />
      <span>
        {t("ui.revision")} {number(record.revision)}
      </span>
      {record.phase === "draft" && (
        <ReasonAction
          record={record}
          type="submit"
          label="submit"
          disabled={role !== "operator"}
        />
      )}
      {record.phase === "review" && (
        <ReasonAction
          record={record}
          type="approve"
          label="approve"
          disabled={role !== "reviewer" || record.kind === "gmp-capa"}
        />
      )}
      <ReasonAction
        record={record}
        type="archive"
        label="archive"
        disabled={role !== "reviewer"}
      />
    </div>
  );
}
export function Checks({
  record,
  keys,
}: {
  record: PharmaRecord;
  keys: readonly string[];
}) {
  const { t, run, role } = usePharma();
  return (
    <div className={css.checklist}>
      {keys.map((key) => (
        <label key={key}>
          <input
            type="checkbox"
            checked={record.checks.includes(key)}
            disabled={
              key === "batchQC"
                ? role !== "reviewer" || record.fields.stage !== 3
                : role !== "operator" || record.phase !== "draft"
            }
            onChange={() =>
              run({
                type: "check",
                id: record.id,
                version: record.version,
                check: key,
              })
            }
          />
          <span>{t(`check.${key}`)}</span>
        </label>
      ))}
    </div>
  );
}
export function Observation({ record }: { record: PharmaRecord }) {
  const { t, state, role, run } = usePharma();
  const [day, setDay] = useState(state.settings.referenceDate);
  const [value, setValue] = useState("");
  return (
    <form
      className={css.observation}
      onSubmit={(e) => {
        e.preventDefault();
        run({
          type: "observe",
          id: record.id,
          version: record.version,
          day,
          value: value.trim() ? Number(value) : NaN,
        });
      }}
    >
      <Field label={t("field.date")}>
        <input
          type="date"
          required
          value={day}
          onChange={(e) => setDay(e.target.value)}
        />
      </Field>
      <Field label={t("ui.observation")}>
        <input
          type="number"
          step="any"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          required
        />
      </Field>
      <Button
        type="submit"
        primary
        disabled={
          role !== "operator" ||
          !["draft", "quarantined"].includes(record.phase)
        }
      >
        {t("ui.capture")}
      </Button>
    </form>
  );
}
export function Trend({ record }: { record: PharmaRecord }) {
  const { t, number, date } = usePharma();
  const values = record.observations.map((r) => r.value);
  const low = Math.min(Number(record.fields.lower ?? 0), ...values),
    high = Math.max(Number(record.fields.upper ?? 10), ...values);
  const span = high - low || 1;
  return (
    <div className={css.trend}>
      <svg viewBox="0 0 600 180" role="img" aria-label={t("ui.trend")}>
        <path d="M20 150H580M20 15V150" stroke="var(--border)" fill="none" />
        <polyline
          points={values
            .map(
              (value, i) =>
                `${30 + (i / Math.max(1, values.length - 1)) * 540},${145 - ((value - low) / span) * 120}`,
            )
            .join(" ")}
          fill="none"
          stroke="var(--primary)"
          strokeWidth="3"
        />
        {values.map((value, i) => (
          <circle
            key={i}
            cx={30 + (i / Math.max(1, values.length - 1)) * 540}
            cy={145 - ((value - low) / span) * 120}
            r="5"
            fill="var(--primary)"
          />
        ))}
      </svg>
      <div className={css.inlineValues}>
        {record.observations.map((o) => (
          <span key={o.day}>
            {date(o.day)}: <b>{number(o.value)}</b>
          </span>
        ))}
      </div>
      {!values.length && <Note>{t("ui.empty")}</Note>}
    </div>
  );
}
export function Details({ record }: { record: PharmaRecord }) {
  const { t, state, number, date } = usePharma();
  const related = record.related
    .map((id) => state.records.find((r) => r.id === id))
    .filter((r): r is PharmaRecord => !!r);
  return (
    <details className={css.details}>
      <summary>
        {t("ui.details")} · {record.id}
      </summary>
      <dl className={css.facts}>
        {Object.entries(record.fields).map(([key, value]) => (
          <div key={key}>
            <dt>{t(`field.${key}`)}</dt>
            <dd>
              {typeof value === "boolean"
                ? t(value ? "ui.yes" : "ui.no")
                : typeof value === "number"
                  ? number(value)
                  : key === "date"
                    ? date(String(value))
                    : String(value) || "—"}
            </dd>
          </div>
        ))}
      </dl>
      <p>
        {t("ui.maker")}: {t(`role.${record.maker}`)}
      </p>
      {record.supersedes && (
        <p>
          {t("ui.supersedes")}: {record.supersedes}
        </p>
      )}
      <div className={css.linked}>
        {related.map((r) => (
          <Link key={r.id} href={pharmaRecordHref(r.kind, r.id)}>
            {t(`pages.${r.kind}.title`)} · {r.id}
            <ArrowUpRight size={12} />
          </Link>
        ))}
      </div>
      <ul>
        {record.files.map((f, i) => (
          <li key={i}>
            {f.name} · {number(f.size)} B
          </li>
        ))}
      </ul>
      <Note>{t("ui.metadataOnly")}</Note>
    </details>
  );
}
export function exportRows(
  filename: string,
  headers: string[],
  rows: unknown[][],
) {
  const blob = new Blob(
    [
      "\uFEFF",
      [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n"),
    ],
    { type: "text/csv;charset=utf-8" },
  );
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function RecordTable({
  kind,
  onSelect,
}: {
  kind: PharmaSlug;
  onSelect?: (id: string) => void;
}) {
  const { t, state, locale, number } = usePharma();
  const [query, setQuery] = useState("");
  const [phase, setPhase] = useState("all");
  const [sort, setSort] = useState("asc");
  const [page, setPage] = useState(0);
  const searchId = useId();
  const rows = recordsOf(state, kind)
    .filter(
      (r) =>
        (r.id + " " + r.name)
          .toLocaleLowerCase(locale)
          .includes(query.trim().toLocaleLowerCase(locale)) &&
        (phase === "all" || r.phase === phase),
    )
    .sort((a, b) => (sort === "asc" ? 1 : -1) * a.name.localeCompare(b.name, locale));
  const current = Math.min(page, Math.max(0, Math.ceil(rows.length / 5) - 1));
  return (
    <div className={css.tableBlock}>
      <div className={css.toolbar}>
        <label htmlFor={searchId} className={css.search}>
          <Search size={15} />
          <input
            id={searchId}
            aria-label={t("ui.search")}
            type="search"
            placeholder={t("ui.search")}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
          />
        </label>
        <select
          aria-label={t("ui.status")}
          value={phase}
          onChange={(e) => {
            setPhase(e.target.value);
            setPage(0);
          }}
        >
          <option value="all">{t("ui.all")}</option>
          {[
            "draft",
            "review",
            "approved",
            "quarantined",
            "released",
            "closed",
          ].map((s) => (
            <option key={s} value={s}>
              {t(`phase.${s}`)}
            </option>
          ))}
        </select>
        <Button onClick={() => setSort(sort === "asc" ? "desc" : "asc")}>
          {t("ui.sort")}: {t(sort === "asc" ? "ui.ascending" : "ui.descending")}
        </Button>
        <Button
          onClick={() =>
            exportRows(
              `adon-pharma-${kind}.csv`,
              [t("ui.record"), t("ui.name"), t("ui.status")],
              rows.map((r) => [r.id, r.name, t(`phase.${r.phase}`)]),
            )
          }
        >
          <Download size={14} />
          {t("ui.export")}
        </Button>
      </div>
      <div
        className={css.tableScroll}
        role="region"
        aria-label={t("ui.records")}
        tabIndex={0}
      >
        <table>
          <thead>
            <tr>
              <th>{t("ui.record")}</th>
              <th>{t("ui.name")}</th>
              <th>{t("ui.status")}</th>
              <th>{t("ui.revision")}</th>
              <th>{t("ui.details")}</th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(current * 5, current * 5 + 5).map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.name}</td>
                <td>
                  <Status record={r} />
                </td>
                <td>{number(r.revision)}</td>
                <td>
                  {onSelect ? (
                    <Button onClick={() => onSelect(r.id)}>
                      {t("ui.select")}
                    </Button>
                  ) : (
                    <Details record={r} />
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && <Note>{t("ui.empty")}</Note>}
      <div className={css.pager}>
        <Button disabled={!current} onClick={() => setPage(current - 1)}>
          {t("ui.previous")}
        </Button>
        <span>
          {number(current + 1)} / {number(Math.max(1, Math.ceil(rows.length / 5)))}
        </span>
        <Button
          disabled={(current + 1) * 5 >= rows.length}
          onClick={() => setPage(current + 1)}
        >
          {t("ui.next")}
        </Button>
      </div>
    </div>
  );
}
export function Stat({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className={css.stat}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
