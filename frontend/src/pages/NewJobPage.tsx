import { Save } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createJob, type CreateJobPayload } from '../api/jobs';
import { PageHeader } from '../components/common/PageHeader';

const initialForm: CreateJobPayload = {
  companyName: 'Northstar Talent Cloud',
  recruiterEmail: 'talent@northstar.example',
  title: '',
  description: '',
  location: '',
  workplaceType: 'REMOTE',
  minSalary: 80000,
  maxSalary: 130000,
  skills: []
};

export function NewJobPage() {
  const [form, setForm] = useState<CreateJobPayload>(initialForm);
  const [skillsText, setSkillsText] = useState('Java, PostgreSQL, Kafka');
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: createJob,
    onSuccess: (job) => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard'] });
      navigate(`/jobs/${job.id}`);
    }
  });

  function submit(event: FormEvent) {
    event.preventDefault();
    mutation.mutate({
      ...form,
      skills: skillsText.split(',').map((skill) => skill.trim()).filter(Boolean)
    });
  }

  return (
    <>
      <PageHeader eyebrow="Recruiter workflow" title="Post a job" />
      <form className="form-grid" onSubmit={submit}>
        <label>
          Company
          <input value={form.companyName} onChange={(event) => setForm({ ...form, companyName: event.target.value })} />
        </label>
        <label>
          Recruiter email
          <input value={form.recruiterEmail} onChange={(event) => setForm({ ...form, recruiterEmail: event.target.value })} />
        </label>
        <label>
          Title
          <input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} />
        </label>
        <label>
          Location
          <input required value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} />
        </label>
        <label>
          Workplace
          <select value={form.workplaceType} onChange={(event) => setForm({ ...form, workplaceType: event.target.value as CreateJobPayload['workplaceType'] })}>
            <option value="REMOTE">Remote</option>
            <option value="HYBRID">Hybrid</option>
            <option value="ONSITE">Onsite</option>
          </select>
        </label>
        <label>
          Salary min
          <input type="number" value={form.minSalary} onChange={(event) => setForm({ ...form, minSalary: Number(event.target.value) })} />
        </label>
        <label>
          Salary max
          <input type="number" value={form.maxSalary} onChange={(event) => setForm({ ...form, maxSalary: Number(event.target.value) })} />
        </label>
        <label className="full">
          Skills
          <input value={skillsText} onChange={(event) => setSkillsText(event.target.value)} />
        </label>
        <label className="full">
          Description
          <textarea required rows={7} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} />
        </label>
        {mutation.error ? <div className="state error full">{(mutation.error as Error).message}</div> : null}
        <button className="button icon-button form-submit" disabled={mutation.isPending}>
          <Save size={18} />
          Publish
        </button>
      </form>
    </>
  );
}

