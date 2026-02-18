import { useState, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import dayjs from 'dayjs';
import type { EServiceType, IServiceLog } from '../../types';
import type { RootState } from '../../store/store';
import { deleteServiceLog, updateServiceLog } from '../../store/serviceLogsSlice';

export interface ServiceLogFilters {
  searchTerm: string;
  filterType: EServiceType | 'all';
  filterStartDate: string;
  filterEndDate: string;
}

export function useServiceLogList() {
  const dispatch = useDispatch();
  const logs = useSelector((state: RootState) => state.serviceLogs.logs);

  // Filters state
  const [filters, setFilters] = useState<ServiceLogFilters>({
    searchTerm: '',
    filterType: 'all',
    filterStartDate: '',
    filterEndDate: '',
  });

  // Edit dialog state
  const [editingLog, setEditingLog] = useState<IServiceLog | null>(null);

  // Filtered logs
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const matchesSearch =
        log.providerId.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        log.carId.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        log.serviceOrder.toLowerCase().includes(filters.searchTerm.toLowerCase());

      const matchesType = filters.filterType === 'all' || log.type === filters.filterType;

      let matchesDate = true;
      if (filters.filterStartDate) {
        matchesDate = matchesDate && dayjs(log.startDate).isAfter(dayjs(filters.filterStartDate).subtract(1, 'day'));
      }
      if (filters.filterEndDate) {
        matchesDate = matchesDate && dayjs(log.startDate).isBefore(dayjs(filters.filterEndDate).add(1, 'day'));
      }

      return matchesSearch && matchesType && matchesDate;
    });
  }, [logs, filters]);

  // Handlers
  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this log?')) {
      dispatch(deleteServiceLog(id));
    }
  };

  const handleEditClick = (log: IServiceLog) => setEditingLog(log);
  const handleCloseEdit = () => setEditingLog(null);

  const handleUpdateLog = (data: IServiceLog) => {
    if (!editingLog) return;
    dispatch(updateServiceLog({ ...data, id: editingLog.id, status: editingLog.status }));
    handleCloseEdit();
  };

  const setFilter = <K extends keyof ServiceLogFilters>(key: K, value: ServiceLogFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return {
    logs,
    filteredLogs,
    filters,
    setFilter,
    editingLog,
    handleDelete,
    handleEditClick,
    handleCloseEdit,
    handleUpdateLog,
  };
}