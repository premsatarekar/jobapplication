import { job } from "../data/job";
import { useModalStore } from "../store/useModalStore";
import ApplyJobModal from "../components/modals/ApplyJobModal";

export default function JobDetailsPage() {
  const openApply = useModalStore((s) => s.openApply);

  return (
    <div className="mx-auto max-w-3xl p-6">
      <div className="rounded-xl border bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold">{job.title}</h1>
        <p className="mt-1 text-gray-600">{job.company} • {job.location}</p>

        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          {[job.type, job.salary, job.experience].map((t) => (
            <span key={t} className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">{t}</span>
          ))}
        </div>

        <p className="mt-6 text-gray-700">{job.description}</p>

        <h3 className="mt-6 font-semibold">Responsibilities</h3>
        <ul className="ml-5 list-disc text-gray-700">
          {job.responsibilities.map((r) => <li key={r}>{r}</li>)}
        </ul>

        <h3 className="mt-6 font-semibold">Requirements</h3>
        <ul className="ml-5 list-disc text-gray-700">
          {job.requirements.map((r) => <li key={r}>{r}</li>)}
        </ul>

        <button
          onClick={openApply}
          className="mt-8 rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
        >
          Apply Now
        </button>
      </div>

      <ApplyJobModal />
    </div>
  );
}