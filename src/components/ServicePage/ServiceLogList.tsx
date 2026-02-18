import React from 'react';
import { DataGrid, type GridColDef, type GridRenderCellParams } from '@mui/x-data-grid';
import dayjs from 'dayjs';
import { TWInput } from '../ui/TWInput';
import { EServiceType, type IServiceLog } from '../../types';
import { TWButton } from '../ui/TWButton';
import { useServiceLogList } from './useServiceLogList';
import { TWSelect } from '../ui/TWSelect';
import EditServiceLogDialog from './EditServiceLogDialog';

const typeChipConfig: Record<EServiceType, string> = {
  [EServiceType.PLANNED]: 'text-green-700 bg-green-50 border-green-300',
  [EServiceType.EMERGENCY]: 'text-red-700 bg-red-50 border-red-300',
  [EServiceType.UNPLANNED]: 'text-yellow-700 bg-yellow-50 border-yellow-300'
};

const filterTypeOptions = [
  { value: 'all', label: 'All Types' },
  ...Object.values(EServiceType).map((v) => ({ value: v, label: v })),
];

const ServiceLogList: React.FC = () => {
  const {
    filteredLogs,
    filters,
    setFilter,
    editingLog,
    handleDelete,
    handleEditClick,
    handleCloseEdit,
    handleUpdateLog,
  } = useServiceLogList();

  const columns: GridColDef<IServiceLog>[] = [
    {
      field: 'startDate',
      headerName: 'Date',
      flex: 1,
      minWidth: 120,
      renderCell: (params: GridRenderCellParams<IServiceLog>) =>
        dayjs(params.value as string).format('MMM D, YYYY'),
    },
    {
      field: 'carId',
      headerName: 'Car ID',
      flex: 1,
      minWidth: 100,
    },
    {
      field: 'providerId',
      headerName: 'Provider',
      flex: 1,
      minWidth: 120,
    },
    {
      field: 'type',
      headerName: 'Type',
      flex: 1,
      minWidth: 120,
      renderCell: (params: GridRenderCellParams<IServiceLog>) => {
        const type = params.value as EServiceType;
        return (
          <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${typeChipConfig[type] ?? ''}`}
          >
            {type}
          </span>
        );
      },
    },
    {
      field: 'serviceDescription',
      headerName: 'Description',
      flex: 2,
      minWidth: 180,
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: (params: GridRenderCellParams<IServiceLog>) => (
        <div className="flex items-center gap-1 h-full">
          <TWButton
            size="sm"
            variant="ghost"
            color="primary"
            onClick={() => handleEditClick(params.row)}
            title="Edit"
          >
            ✏️
          </TWButton>
          <TWButton
            size="sm"
            variant="ghost"
            color="error"
            onClick={() => handleDelete(params.row.id)}
            title="Delete"
          >
            🗑
          </TWButton>
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-6xl mx-auto mt-8 p-4">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Service Logs History</h2>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <TWInput
            label="Search"
            placeholder="Provider, Car, Order..."
            fullWidth
            value={filters.searchTerm}
            onChange={(e) => setFilter('searchTerm', e.target.value)}
          />
          <TWSelect
            label="Filter by Type"
            fullWidth
            options={filterTypeOptions}
            value={filters.filterType}
            onChange={(e) => setFilter('filterType', e.target.value as typeof filters.filterType)}
          />
          <TWInput
            type="date"
            label="From Date"
            fullWidth
            value={filters.filterStartDate}
            onChange={(e) => setFilter('filterStartDate', e.target.value)}
          />
          <TWInput
            type="date"
            label="To Date"
            fullWidth
            value={filters.filterEndDate}
            onChange={(e) => setFilter('filterEndDate', e.target.value)}
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <DataGrid<IServiceLog>
          rows={filteredLogs}
          columns={columns}
          pageSizeOptions={[10, 25, 50]}
          initialState={{
            pagination: { paginationModel: { pageSize: 10 } },
          }}
          disableRowSelectionOnClick
          autoHeight
          sx={{
            border: 'none',
            '& .MuiDataGrid-columnHeaders': {
              backgroundColor: '#f9fafb',
              borderBottom: '1px solid #e5e7eb',
            },
            '& .MuiDataGrid-cell': {
              borderBottom: '1px solid #f3f4f6',
            },
            '& .MuiDataGrid-row:hover': {
              backgroundColor: '#f9fafb',
            },
          }}
        />
      </div>

      {editingLog && (
        <EditServiceLogDialog
          open={!!editingLog}
          log={editingLog}
          onClose={handleCloseEdit}
          onSave={handleUpdateLog}
        />
      )}
    </div>
  );
};

export default ServiceLogList;