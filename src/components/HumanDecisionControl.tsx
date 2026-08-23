'use client';

import React, { useState } from 'react';
import { ShieldCheck, CheckCircle, XCircle, Clock, Send, UserCheck, AlertTriangle } from 'lucide-react';
import { RequestStatus, CitizenRequest } from '@/types';
import { submitHumanDecision } from '@/lib/api';

interface HumanDecisionControlProps {
  request: CitizenRequest;
  onDecisionUpdated: (updated: CitizenRequest) => void;
}

export function HumanDecisionControl({ request, onDecisionUpdated }: HumanDecisionControlProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedAction, setSelectedAction] = useState<RequestStatus | null>(null);
  const [notes, setNotes] = useState('');
  const [officerName, setOfficerName] = useState('District Planning Officer (DPO)');
  const [showModal, setShowModal] = useState(false);

  const handleOpenModal = (action: RequestStatus) => {
    setSelectedAction(action);
    setNotes(
      action === 'approved' 
        ? 'Sanctioned under statutory scheme guidelines. Administrative and technical feasibility verified.'
        : action === 'rejected'
        ? 'Rejected due to statutory ineligibility or prohibited work clause. Informed applicant.'
        : action === 'deferred'
        ? 'Deferred pending field physical inspection and land survey report.'
        : 'Escalated to State/National Nodal Directorate for special budgetary consideration.'
    );
    setShowModal(true);
  };

  const handleConfirmDecision = async () => {
    if (!selectedAction) return;
    setIsSubmitting(true);
    try {
      const updated = await submitHumanDecision(request.id, selectedAction, notes, officerName);
      if (updated) {
        onDecisionUpdated(updated);
        setShowModal(false);
      } else {
        const localUpdated: CitizenRequest = {
          ...request,
          status: selectedAction,
          decision_notes: notes,
          decision_by: officerName,
          decision_timestamp: new Date().toISOString()
        };
        onDecisionUpdated(localUpdated);
        setShowModal(false);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusBadge = (status: RequestStatus) => {
    switch (status) {
      case 'approved':
        return { bg: 'bg-emerald-50 text-emerald-800 border-emerald-300', label: 'Approved & Sanctioned' };
      case 'rejected':
        return { bg: 'bg-rose-50 text-rose-800 border-rose-300', label: 'Officially Rejected' };
      case 'deferred':
        return { bg: 'bg-amber-50 text-amber-800 border-amber-300', label: 'Deferred for Inspection' };
      case 'escalated':
        return { bg: 'bg-blue-50 text-blue-800 border-blue-300', label: 'Escalated to Ministry' };
      default:
        return { bg: 'bg-slate-100 text-slate-700 border-slate-200', label: 'Pending Human Decision' };
    }
  };

  const currentStatusInfo = getStatusBadge(request.status);

  return (
    <div className="relative overflow-hidden rounded-3xl border-2 border-primary/20 bg-gradient-to-br from-white via-white to-sky-50/50 p-6 sm:p-7 shadow-sm transition-all">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200/80">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-primary/10 text-primary border border-primary/15 shadow-2xs">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                Statutory Human Administrative Determination
              </h3>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200">
                Non-Delegable
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              AI systems provide citations and evidence flags only. Final executive authority rests exclusively with authorized government officers.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-xs text-slate-400 font-medium">Current Status:</span>
          <span className={`text-xs font-bold px-3 py-1 rounded-full border shadow-2xs ${currentStatusInfo.bg}`}>
            {currentStatusInfo.label}
          </span>
        </div>
      </div>

      {/* Decision Audit Trail if already decided */}
      {request.status !== 'pending_review' && request.decision_notes && (
        <div className="mb-5 p-4.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5 shadow-2xs">
          <div className="flex items-center justify-between font-semibold">
            <span className="flex items-center gap-1.5 text-slate-900 font-bold">
              <UserCheck className="w-4 h-4 text-primary" />
              <span>Decided by: {request.decision_by || 'Government Officer'}</span>
            </span>
            <span className="text-slate-500 font-mono text-[11px]">
              {request.decision_timestamp ? new Date(request.decision_timestamp).toLocaleString() : 'Just now'}
            </span>
          </div>
          <p className="italic pt-1.5 border-t border-slate-200 text-slate-600">
            &ldquo;{request.decision_notes}&rdquo;
          </p>
        </div>
      )}

      {/* Human Action Button Group with instant press feedback (§1, §10) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          onClick={() => handleOpenModal('approved')}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs hover:shadow-md transition-all apple-press cursor-pointer"
        >
          <CheckCircle className="w-4 h-4" />
          <span>Approve & Sanction</span>
        </button>

        <button
          onClick={() => handleOpenModal('rejected')}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider bg-rose-600 hover:bg-rose-700 text-white shadow-xs hover:shadow-md transition-all apple-press cursor-pointer"
        >
          <XCircle className="w-4 h-4" />
          <span>Reject Ineligible</span>
        </button>

        <button
          onClick={() => handleOpenModal('deferred')}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider bg-amber-500 hover:bg-amber-600 text-white shadow-xs hover:shadow-md transition-all apple-press cursor-pointer"
        >
          <Clock className="w-4 h-4" />
          <span>Defer for Inspection</span>
        </button>

        <button
          onClick={() => handleOpenModal('escalated')}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider bg-sky-600 hover:bg-sky-700 text-white shadow-xs hover:shadow-md transition-all apple-press cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>Escalate to Nodal Desk</span>
        </button>
      </div>

      {/* Decision Confirmation Modal with Apple Blur Dimming Scrim */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-md p-4 animate-fadeIn">
          <div className="w-full max-w-lg rounded-3xl bg-white border border-slate-200 p-6 sm:p-7 shadow-2xl space-y-4 text-slate-900">
            <div className="flex items-center gap-2 text-slate-900 font-extrabold text-lg tracking-tight">
              <AlertTriangle className="w-5 h-5 text-amber-500" />
              <span>Confirm Statutory Administrative Determination</span>
            </div>

            <p className="text-xs text-slate-500">
              You are about to record a legally binding determination for Request ID{' '}
              <span className="font-mono font-bold text-slate-900">{request.id}</span>.
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Authorized Officer Name / Designation:
              </label>
              <input
                type="text"
                value={officerName}
                onChange={e => setOfficerName(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 font-medium focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Administrative Justification & Sanction Notes:
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Enter formal justification for audit records..."
                className="w-full text-xs p-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 resize-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                disabled={isSubmitting}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 apple-press cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDecision}
                disabled={isSubmitting}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-primary hover:bg-primary/90 apple-press cursor-pointer flex items-center gap-1.5 shadow-sm"
              >
                {isSubmitting ? 'Recording Audit...' : 'Commit Human Determination'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
