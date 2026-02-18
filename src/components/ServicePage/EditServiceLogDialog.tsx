import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import { EServiceType, type IServiceLog } from '../../types';
import { TWInput } from '../ui/TWInput';
import { TWSelect } from '../ui/TWSelect';
import { TWButton } from '../ui/TWButton';
import { TWDialog } from '../ui/TWDialog';

const editSchema = yup.object({
  providerId: yup.string().required('Required'),
  serviceOrder: yup.string().required('Required'),
  carId: yup.string().required('Required'),
  odometer: yup.number().positive().required(),
  engineHours: yup.number().positive().required(),
  startDate: yup.string().required(),
  endDate: yup.string().required(),
  type: yup.mixed<EServiceType>().oneOf(Object.values(EServiceType)).required(),
  serviceDescription: yup.string().required(),
});

const serviceTypeOptions = Object.values(EServiceType).map((v) => ({
  value: v,
  label: v.charAt(0).toUpperCase() + v.slice(1),
}));

interface EditServiceLogDialogProps {
  open: boolean;
  log: IServiceLog;
  onClose: () => void;
  onSave: (data: IServiceLog) => void;
}

const EditServiceLogDialog: React.FC<EditServiceLogDialogProps> = ({
  open,
  log,
  onClose,
  onSave,
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<IServiceLog>({
    resolver: yupResolver(editSchema) as any,
    defaultValues: log,
  });

  const onSubmit = (data: IServiceLog) => {
    onSave(data);
  };

  return (
    <TWDialog
      open={open}
      onClose={onClose}
      title="Edit Service Log"
      maxWidth="md"
      actions={
        <>
          <TWButton variant="ghost" color="inherit" type="button" onClick={onClose}>
            Cancel
          </TWButton>
          <TWButton
            variant="contained"
            color="primary"
            type="button"
            onClick={handleSubmit(onSubmit)}
          >
            Save Changes
          </TWButton>
        </>
      }
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Controller
          name="providerId"
          control={control}
          render={({ field }) => (
            <TWInput {...field} label="Provider ID" fullWidth error={errors.providerId?.message} />
          )}
        />
        <Controller
          name="carId"
          control={control}
          render={({ field }) => (
            <TWInput {...field} label="Car ID" fullWidth error={errors.carId?.message} />
          )}
        />
        <Controller
          name="startDate"
          control={control}
          render={({ field }) => (
            <TWInput {...field} type="date" label="Start Date" fullWidth />
          )}
        />
        <Controller
          name="type"
          control={control}
          render={({ field }) => (
            <TWSelect {...field} label="Type" fullWidth options={serviceTypeOptions} />
          )}
        />
        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-gray-700 block mb-1">Description</label>
          <Controller
            name="serviceDescription"
            control={control}
            render={({ field }) => (
              <textarea
                {...field}
                rows={3}
                className="w-full px-3 py-2 rounded-md border border-gray-300 text-sm bg-white text-gray-900 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              />
            )}
          />
        </div>
      </div>
    </TWDialog>
  );
};

export default EditServiceLogDialog;