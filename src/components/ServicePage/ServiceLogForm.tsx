import React, { useEffect } from 'react';
import { useForm, Controller, useWatch } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';
import { EServiceType, type TServiceLogFormData } from '../../types';
import type { RootState } from '../../store/store';
import { addServiceLog, clearDraft, saveDraft, setSaving } from '../../store/serviceLogsSlice';
import { TWInput } from '../ui/TWInput';
import { TWButton } from '../ui/TWButton';
import { TWSelect } from '../ui/TWSelect';

const schema = yup.object({
  providerId: yup.string().required('Provider ID is required'),
  serviceOrder: yup.string().required('Service Order is required'),
  carId: yup.string().required('Car ID is required'),
  odometer: yup
    .number()
    .typeError('Must be a number')
    .positive('Must be positive')
    .required('Odometer is required'),
  engineHours: yup
    .number()
    .typeError('Must be a number')
    .positive('Must be positive')
    .required('Engine Hours is required'),
  startDate: yup.string().required('Start Date is required'),
  endDate: yup.string().required('End Date is required'),
  type: yup.mixed<EServiceType>().oneOf(Object.values(EServiceType)).required('Type is required'),
  serviceDescription: yup.string().required('Description is required'),
}).required();

const initialFormValues: TServiceLogFormData = {
  providerId: '',
  serviceOrder: '',
  carId: '',
  odometer: 0,
  engineHours: 0,
  startDate: dayjs().format('YYYY-MM-DD'),
  endDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
  type: EServiceType.PLANNED,
  serviceDescription: '',
};

const serviceTypeOptions = Object.values(EServiceType).map((v) => ({
  value: v,
  label: v.charAt(0).toUpperCase() + v.slice(1),
}));

const ServiceLogForm: React.FC = () => {
  const dispatch = useDispatch();

  const { draft, isSaving } = useSelector((state: RootState) => state.serviceLogs);
  const hasDraftData = draft && (draft.providerId || draft.carId || draft.serviceDescription);

  const {
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isDirty },
  } = useForm<TServiceLogFormData>({
    resolver: yupResolver(schema),
    defaultValues: draft || initialFormValues, 
  });

  const watchedValues = useWatch({ control });
  useEffect(() => {
    if (isDirty) {
      dispatch(setSaving());
      const timer = setTimeout(() => {
        dispatch(saveDraft(watchedValues as TServiceLogFormData));
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [watchedValues, isDirty, dispatch]);

  const startDateValue = useWatch({ control, name: 'startDate' });
  useEffect(() => {
    if (startDateValue) {
      setValue('endDate', dayjs(startDateValue).add(1, 'day').format('YYYY-MM-DD'));
    }
  }, [startDateValue, setValue]);

  const onSubmit = (data: TServiceLogFormData) => {
    dispatch(addServiceLog({ ...data, id: uuidv4(), status: 'completed' as const }));
    dispatch(clearDraft());
    reset({
      ...initialFormValues,
      startDate: dayjs().format('YYYY-MM-DD'),
      endDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
    });
  };

  const handleClearDraft = () => {
    dispatch(clearDraft());
    reset({
      ...initialFormValues,
      startDate: dayjs().format('YYYY-MM-DD'),
      endDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
    });
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4">
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Create Service Log</h2>
          <span className={`text-xs ${isSaving ? 'text-blue-500' : 'text-gray-400'}`}>
            {isSaving 
              ? 'Saving...' 
              : hasDraftData 
                ? 'Draft saved ✓' 
                : 'No active draft'
            }
          </span> 
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
            <Controller
              name="providerId"
              control={control}
              render={({ field }) => (
                <TWInput
                  {...field}
                  label="Provider ID"
                  fullWidth
                  error={errors.providerId?.message}
                />
              )}
            />
            <Controller
              name="serviceOrder"
              control={control}
              render={({ field }) => (
                <TWInput
                  {...field}
                  label="Service Order"
                  fullWidth
                  error={errors.serviceOrder?.message}
                />
              )}
            />
            <Controller
              name="carId"
              control={control}
              render={({ field }) => (
                <TWInput
                  {...field}
                  label="Car ID"
                  fullWidth
                  error={errors.carId?.message}
                />
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <Controller
              name="odometer"
              control={control}
              render={({ field }) => (
                <TWInput
                  {...field}
                  type="number"
                  label="Odometer (mi)"
                  fullWidth
                  error={errors.odometer?.message}
                />
              )}
            />
            <Controller
              name="engineHours"
              control={control}
              render={({ field }) => (
                <TWInput
                  {...field}
                  type="number"
                  label="Engine Hours"
                  fullWidth
                  error={errors.engineHours?.message}
                />
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <Controller
              name="startDate"
              control={control}
              render={({ field }) => (
                <TWInput
                  {...field}
                  type="date"
                  label="Start Date"
                  fullWidth
                  error={errors.startDate?.message}
                />
              )}
            />
            <Controller
              name="endDate"
              control={control}
              render={({ field }) => (
                <TWInput
                  {...field}
                  type="date"
                  label="End Date"
                  fullWidth
                  error={errors.endDate?.message}
                />
              )}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <TWSelect
                  {...field}
                  label="Type"
                  fullWidth
                  options={serviceTypeOptions}
                  error={errors.type?.message}
                />
              )}
            />
          </div>

          <div className="mb-6">
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Description
            </label>
            <Controller
              name="serviceDescription"
              control={control}
              render={({ field }) => (
                <textarea
                  {...field}
                  rows={3}
                  className={`
                    w-full px-3 py-2 rounded-md border text-sm bg-white text-gray-900
                    outline-none transition-all resize-none
                    focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                    ${errors.serviceDescription ? 'border-red-500' : 'border-gray-300'}
                  `}
                />
              )}
            />
            {errors.serviceDescription && (
              <span className="text-xs text-red-500">{errors.serviceDescription.message}</span>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <TWButton variant="outlined" color="error" type="button" onClick={handleClearDraft}>
              Clear Draft
            </TWButton>
            <TWButton variant="contained" color="primary" type="submit">
              Create Service Log
            </TWButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ServiceLogForm;