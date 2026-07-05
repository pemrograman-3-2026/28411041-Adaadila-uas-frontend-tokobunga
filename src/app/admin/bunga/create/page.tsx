'use client';
import React, { useEffect, useState } from 'react';
import { api } from '@/lib/axios';
import { useRouter } from 'next/navigation';
import { showToast } from '@/components/toast/Toast';

export default function AdminCreateBungaPage() {
  const router = useRouter();
  const [nama, setNama] = useState('');
  const [harga, setHarga] = useState(0);
  const [stok, setStok] = useState(0);
  const [deskripsi, setDeskripsi] = useState('');
  const [gambar, setGambar] = useState<File | null>(null);

  const onSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('nama', nama);
      formData.append('harga', harga.toString());
      formData.append('stok', stok.toString());
      formData.append('deskripsi', deskripsi);

      if (!gambar) {
        showToast('Mohon pilih gambar', 'danger');
        return;
      }

      formData.append('gambar', gambar);
      
      const res = await api.post('bunga/create', formData);
      showToast(res.data.message, 'success');
      router.push('/admin/bunga');
    } catch (error) {
      console.log(error);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileSelected = e.target.files ? e.target.files[0] : null;
    setGambar(fileSelected);
  };

  return (
    <div>
      <h4>Input Bunga</h4>
      <div className="row">
        <div className="col-md-6">
          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Nama Bunga</label>
              <input
                type="text"
                name="nama"
                className="form-control"
                onChange={(e) => setNama(e.target.value)}
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label small fw-semibold">Harga</label>
              <input
                type="number"
                name="harga"
                className="form-control"
                onChange={(e) => setHarga(Number(e.target.value))}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Stok</label>
              <input
                type="number"
                name="stok"
                className="form-control"
                onChange={(e) => setStok(Number(e.target.value))}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Deskripsi</label>
              <textarea
                name="deskripsi"
                className="form-control"
                onChange={(e) => setDeskripsi(e.target.value)}
              ></textarea>
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Gambar Bunga</label>
              <input
                type="file"
                name="gambar"
                className="form-control"
                onChange={handleFileChange}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
            >
              Save Bunga
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}