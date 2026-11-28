import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useSubmitApplication } from '../../hooks/useSubmitApplication';
import { useModalStore } from '../../store/useModalStore';
import {
  applicationSchema,
  NOTICE_PERIODS,
} from '../../validations/applicationSchema';
import FormField, { inputClass } from '../ui/FormField';
import Modal from '../ui/Modal';

export default function ApplyJobModal() {
  const { isApplyOpen, closeApply } = useModalStore();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(applicationSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      experience: '',
      noticePeriod: '',
      coverLetter: '',
      terms: false,
    },
  });

  const { mutate, isPending } = useSubmitApplication();

  const coverLetterLength = watch('coverLetter')?.length || 0;

  const handleClose = () => {
    reset();
    closeApply();
  };

  const onSubmit = (data) => {
    mutate(data, {
      onSuccess: (res) => {
        toast.success(res.message);
        handleClose();
      },
      onError: (err) => {
        // Server ne jis field ki galti batayi, wahi field me error dikhao
        err.fieldErrors?.forEach(({ field, message }) => {
          setError(field, { type: 'server', message });
        });
        toast.error(err.message);
      },
    });
  };

  const onInvalid = () => toast.error('Form me kuch galtiyan hain, check karo');

  return (
    <Modal
      isOpen={isApplyOpen}
      onClose={handleClose}
      title="Apply for Frontend Developer"
    >
      <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
        <FormField label="Full Name" required error={errors.fullName}>
          <input
            {...register('fullName')}
            placeholder="Rahul Sharma"
            className={inputClass(errors.fullName)}
          />
        </FormField>

        <FormField label="Email" required error={errors.email}>
          <input
            {...register('email')}
            type="email"
            placeholder="rahul@gmail.com"
            className={inputClass(errors.email)}
          />
        </FormField>

        <FormField label="Phone" required error={errors.phone}>
          <input
            {...register('phone')}
            maxLength={10}
            placeholder="9876543210"
            className={inputClass(errors.phone)}
          />
        </FormField>

        <div className="grid grid-cols-2 gap-4">
          <FormField
            label="Experience (years)"
            required
            error={errors.experience}
          >
            <input
              {...register('experience')}
              type="number"
              step="0.5"
              className={inputClass(errors.experience)}
            />
          </FormField>

          <FormField label="Notice Period" required error={errors.noticePeriod}>
            <select
              {...register('noticePeriod')}
              className={inputClass(errors.noticePeriod)}
            >
              <option value="">Select</option>
              {NOTICE_PERIODS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField label="Resume (PDF, max 2MB)" required error={errors.resume}>
          <input
            {...register('resume')}
            type="file"
            accept=".pdf"
            disabled={isPending}
            className="w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-blue-700"
          />
        </FormField>

        <FormField label="Cover Letter" error={errors.coverLetter}>
          <textarea
            {...register('coverLetter')}
            rows={3}
            className={inputClass(errors.coverLetter)}
            placeholder="Apne baare me kuch batao..."
          />
          <p className="mt-1 text-right text-xs text-gray-400">
            {coverLetterLength}/1000
          </p>
        </FormField>

        <div className="mb-4">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" {...register('terms')} />
            Main terms & conditions accept karta/karti hoon
          </label>
          {errors.terms && (
            <p className="mt-1 text-xs text-red-600">{errors.terms.message}</p>
          )}
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={handleClose}
            disabled={isPending}
            className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50 disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {isPending ? 'Submitting...' : 'Submit Application'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
