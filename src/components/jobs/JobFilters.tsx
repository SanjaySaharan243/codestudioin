import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  ROLE_CATEGORIES,
  EMPLOYMENT_TYPES,
  WORK_MODES,
  EXPERIENCE_BANDS,
  DATE_POSTED_OPTIONS,
  SOURCE_TYPES,
} from "@/lib/jobs";

export interface JobFilterState {
  q: string;
  chip: string;
  roles: string[];
  employment: string[];
  workModes: string[];
  experience: string[];
  batches: string[];
  city: string;
  datePosted: string;
  sourceTypes: string[];
  sort: string;
}

export const EMPTY_FILTERS: JobFilterState = {
  q: "",
  chip: "all",
  roles: [],
  employment: [],
  workModes: [],
  experience: [],
  batches: [],
  city: "",
  datePosted: "",
  sourceTypes: [],
  sort: "recent",
};

export const BATCH_OPTIONS = ["2024", "2025", "2026", "2027"];

export function activeFilterCount(f: JobFilterState): number {
  return (
    f.roles.length +
    f.employment.length +
    f.workModes.length +
    f.experience.length +
    f.batches.length +
    f.sourceTypes.length +
    (f.city ? 1 : 0) +
    (f.datePosted ? 1 : 0) +
    (f.q ? 1 : 0) +
    (f.chip && f.chip !== "all" ? 1 : 0)
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-b border-border pb-4">
      <legend className="mb-2 text-sm font-semibold">{title}</legend>
      <div className="space-y-2">{children}</div>
    </fieldset>
  );
}

function CheckRow({
  id,
  label,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={id} checked={checked} onCheckedChange={(v) => onChange(!!v)} />
      <Label htmlFor={id} className="cursor-pointer text-sm font-normal text-muted-foreground">
        {label}
      </Label>
    </div>
  );
}

export function JobFilters({
  value,
  onChange,
  onReset,
}: {
  value: JobFilterState;
  onChange: (next: JobFilterState) => void;
  onReset: () => void;
}) {
  const toggle = (key: keyof JobFilterState, item: string) => {
    const list = value[key] as string[];
    onChange({
      ...value,
      [key]: list.includes(item) ? list.filter((x) => x !== item) : [...list, item],
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">Filters</h2>
        <Button variant="ghost" size="sm" onClick={onReset}>
          Clear all
        </Button>
      </div>

      <Group title="Role category">
        {ROLE_CATEGORIES.map((r) => (
          <CheckRow
            key={r}
            id={`role-${r}`}
            label={r}
            checked={value.roles.includes(r)}
            onChange={() => toggle("roles", r)}
          />
        ))}
      </Group>

      <Group title="Job type">
        {EMPLOYMENT_TYPES.map((t) => (
          <CheckRow
            key={t}
            id={`type-${t}`}
            label={t}
            checked={value.employment.includes(t)}
            onChange={() => toggle("employment", t)}
          />
        ))}
      </Group>

      <Group title="Work mode">
        {WORK_MODES.map((m) => (
          <CheckRow
            key={m}
            id={`mode-${m}`}
            label={m}
            checked={value.workModes.includes(m)}
            onChange={() => toggle("workModes", m)}
          />
        ))}
      </Group>

      <Group title="Experience">
        {EXPERIENCE_BANDS.map((e) => (
          <CheckRow
            key={e}
            id={`exp-${e}`}
            label={e}
            checked={value.experience.includes(e)}
            onChange={() => toggle("experience", e)}
          />
        ))}
      </Group>

      <Group title="Graduation batch">
        {BATCH_OPTIONS.map((b) => (
          <CheckRow
            key={b}
            id={`batch-${b}`}
            label={b}
            checked={value.batches.includes(b)}
            onChange={() => toggle("batches", b)}
          />
        ))}
      </Group>

      <Group title="Location">
        <Input
          value={value.city}
          onChange={(e) => onChange({ ...value, city: e.target.value })}
          placeholder="City, e.g. Bengaluru"
          aria-label="Filter by city"
        />
      </Group>

      <Group title="Date posted">
        <div className="flex flex-wrap gap-2">
          {DATE_POSTED_OPTIONS.map((d) => (
            <Button
              key={d.value}
              size="sm"
              variant={value.datePosted === d.value ? "default" : "outline"}
              onClick={() => onChange({ ...value, datePosted: value.datePosted === d.value ? "" : d.value })}
            >
              {d.label}
            </Button>
          ))}
        </div>
      </Group>

      <Group title="Source type">
        {SOURCE_TYPES.map((s) => (
          <CheckRow
            key={s.value}
            id={`src-${s.value}`}
            label={s.label}
            checked={value.sourceTypes.includes(s.value)}
            onChange={() => toggle("sourceTypes", s.value)}
          />
        ))}
      </Group>
    </div>
  );
}
