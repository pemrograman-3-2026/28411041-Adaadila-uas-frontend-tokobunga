'use client';

import Link from 'next/link';
import { showToast } from '@/components/toast/Toast';
import { api } from '@/lib/axios';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';

export default function EditJenisPage() {
  const [namaJenis, setNamaJenis] = useState('');
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const ambilDataJenis = async () => {
    if (id) {
      try {
        const res = await api.get(`jenis/get/${id}`);
        if (res.data && res.data.nama_jenis) {
          setNamaJenis(res.data.nama_jenis);
        }
      } catch (error) {
        console.log(error);
      }
    }
  };
  useEffect(() => {
    ambilDataJenis();
  }, []);

  const onSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    try {
      const res = await api.put(`jenis/update/${id}`, {
        nama_jenis: namaJenis,
      });
      const isAgree = confirm('apakah kamu yakin ingin mengubah nya?');
      setNamaJenis('');
      router.push('/admin/jenis');
    } catch (error) {
      console.log(error);
      if (axios.isAxiosError(error) && error.response) {
        showToast(error.response.data.message || 'Terjadi kesalahan', 'error' as any);
      } else {
        showToast('Terjadi kesalahan koneksi', 'error' as any);
      }
    }
  };

  return (
    <div>
      <h4>Edit Jenis</h4>
      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label className="form-label small fw-semibold">Nama Jenis</label>
          <input
            type="text"
            name="nama_jenis"
            className="form-control form-control-sm py-2"
            value={namaJenis}
            onChange={(e) => setNamaJenis(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="btn btn-primary"
        >
          Save
        </button>
      </form>
    </div>
  );
}
