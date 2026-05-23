import { Search } from 'lucide-react';
import type { JobFilters as Filters } from '../../api/jobs';

interface JobFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export function JobFilters({ filters, onChange }: JobFiltersProps) {
  return (
    <section className="filter-bar">
      <label className="search-field">
        <Search size={18} />
        <input
          value={filters.q ?? ''}
          onChange={(event) => onChange({ ...filters, q: event.target.value })}
          placeholder="Search title, company, or description"
        />
      </label>
      <input
        value={filters.skill ?? ''}
        onChange={(event) => onChange({ ...filters, skill: event.target.value })}
        placeholder="Skill"
      />
      <input
        value={filters.location ?? ''}
        onChange={(event) => onChange({ ...filters, location: event.target.value })}
        placeholder="Location"
      />
      <select
        value={filters.workplaceType ?? ''}
        onChange={(event) => onChange({ ...filters, workplaceType: event.target.value as Filters['workplaceType'] })}
      >
        <option value="">Any workplace</option>
        <option value="REMOTE">Remote</option>
        <option value="HYBRID">Hybrid</option>
        <option value="ONSITE">Onsite</option>
      </select>
    </section>
  );
}

