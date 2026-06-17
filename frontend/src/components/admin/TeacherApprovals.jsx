import React from 'react';
import { Mail, BadgeCheck, Wand2 } from 'lucide-react';
import DataTable from '../common/DataTable';

export default function TeacherApprovals({ teachers, handleApproveTeacher }) {
  const columns = [
    {
      key: 'name',
      label: 'Teacher',
      render: (value, teacher) => (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 bg-[#1e2e3d] text-white rounded-2xl flex items-center justify-center font-black text-sm uppercase shrink-0">
            {value?.charAt(0) || 'T'}
          </div>
          <div>
            <p className="font-extrabold text-slate-900 text-sm">{value}</p>
            <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1 font-semibold">
              <Mail className="h-3.5 w-3.5 text-slate-400" /> {teacher.email}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
          value === 'active' ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' : 'bg-rose-50 text-rose-800 border border-rose-100'
        }`}>
          {value}
        </span>
      ),
    },
    {
      key: 'loginID',
      label: 'HOD ID',
      render: (value, teacher) =>
        teacher.status === 'pending' ? (
          <span className="font-mono text-rose-600 font-extrabold text-xs bg-rose-50 px-2 py-1 rounded-md">
            Auto on approval
          </span>
        ) : (
          <span className="font-mono text-cyan-600 font-extrabold text-xs bg-cyan-50 px-2 py-1 rounded-md">
            {value}
          </span>
        ),
    },
  ];

  return (
    <div className="space-y-6 text-left animate-fade-in-up">
      <div>
        <h3 className="font-extrabold text-slate-900 text-lg uppercase tracking-wider">Teacher ID Automation</h3>
        <p className="text-xs text-slate-500 mt-1">
          Approve newly registered faculty members. FairnessForge automatically assigns sequential teacher IDs.
        </p>
        <div className="h-0.5 w-12 bg-cyan-500 mt-3"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200/85 rounded-2xl p-4.5 shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">ID Format Rule</p>
          <p className="font-mono text-lg font-black text-[#00b4d8] mt-1">T-###</p>
          <p className="text-xs text-slate-500 mt-2">Fully automated sequential supervisor prefix registration.</p>
        </div>
        <div className="bg-white border border-slate-200/85 rounded-2xl p-4.5 shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Role Allocation</p>
          <p className="text-sm font-bold text-slate-800 mt-1">Supervisor status assigned</p>
          <p className="text-xs text-slate-500 mt-2">Active accounts get full evaluation access boards.</p>
        </div>
        <div className="bg-white border border-slate-200/85 rounded-2xl p-4.5 shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">Student Mapping</p>
          <p className="font-mono text-xs font-black text-slate-800 mt-1">G###-RegNo</p>
          <p className="text-xs text-slate-500 mt-2">Automatically associated during student sign-on request.</p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={teachers}
        searchableFields={['name', 'email', 'status', 'loginID']}
        itemsPerPage={6}
        rowActions={(teacher) =>
          teacher.status === 'pending' ? (
            <div className="flex items-center gap-2 justify-end min-w-[200px]">
              <span className="flex items-center gap-1 text-[10px] font-black text-rose-700 bg-rose-50 border border-rose-100 px-2.5 py-1.5 rounded-xl">
                <Wand2 className="h-3.5 w-3.5 text-rose-500" /> Auto ID
              </span>
              <button
                onClick={() => handleApproveTeacher(teacher._id)}
                className="bg-rose-600 hover:bg-rose-700 text-white font-black px-4 py-2.5 rounded-xl text-xs transition shrink-0 cursor-pointer"
              >
                Approve
              </button>
            </div>
          ) : (
            <span className="text-xs text-slate-500 font-extrabold uppercase tracking-wider flex items-center justify-end gap-1 min-w-[200px]">
              <BadgeCheck className="h-4 w-4 text-emerald-500" /> Authorized
            </span>
          )
        }
      />
    </div>
  );
}