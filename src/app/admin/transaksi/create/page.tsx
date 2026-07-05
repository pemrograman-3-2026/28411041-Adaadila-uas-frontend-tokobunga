'use client';
import React, { useEffect, useState } from 'react';
import { api } from '@/lib/axios';
import { useRouter } from 'next/navigation';
import { showToast } from '@/components/toast/Toast';

export default function AdminCreateTransaksiPage() {
  const router = useRouter();
  const [userId, setUserId] = useState(0);
  const [bungaId, setBungaId] = useState(0);
  const [qty, setQty] = useState(0);
  const [status, setStatus] = useState(' ');

  const onSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    try {
      const data = {
        userId: userId,
        bungaId: bungaId,
        qty: qty,
        status: status,
      };

      const res = await api.post('transaksi/create', data);
      showToast(res.data.message, 'success');
      router.push('/admin/transaksi');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h4>Input Transaksi</h4>
      <div className="row">
        <div className="col-md-6">
          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">User Id</label>
              <input
                type="number"
                name="userId"
                className="form-control"
                onChange={(e) => setUserId(Number(e.target.value))}
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label small fw-semibold">Bunga Id</label>
              <input
                type="number"
                name="bungaId"
                className="form-control"
                onChange={(e) => setBungaId(Number(e.target.value))}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Qty</label>
              <input
                type="number"
                name="qty"
                className="form-control"
                onChange={(e) => setQty(Number(e.target.value))}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Status</label>
              <select
                name="status"
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Pending">Pending</option>
                <option value="Success">Success</option>
                <option value="Failed">Failed</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
            >
              Save Transaksi
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}