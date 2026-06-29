'use client';

import { api } from '@/lib/axios';
import { showToast } from '@/components/toast/Toast';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export interface IJenis {
  id: number;
  nama_jenis: string;
  created_at: string;
  updated_at: string;
}

export default function JenisPage() {
  const [data, setData] = useState<IJenis[]>([]);
  const router = useRouter();

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const res = await api.get('jenis/get-all');
      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteData = async (id: number) => {
    const isAgree = confirm('Apa kamu yakin ingin menghapus?');
    

    if (isAgree) {
      try {
        const res = await api.delete(`jenis/delete/${id}`);
        showToast(res.data.message, 'success');
        getData();
      } catch (error: any) {
        showToast(error.response.data.message, 'danger');
      }
    }
  };

  return (
    <div>
      <h4>Data Jenis</h4>
      <Link href={'/admin/jenis/create'}>
        <button
          type="button"
          className="btn btn-primary"
        >
          Tambah Jenis
        </button>
      </Link>
      <table className="table table-hover mt-4">
        <thead>
          <tr>
            <td>Nama Jenis</td>
            <td>Aksi</td>
          </tr>
        </thead>

        <tbody>
          {data.map((d) => {
            return (
              <tr key={d.id}>
                <td>{d.nama_jenis}</td>
                <td>
                  <div className="d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-warning"
                      onClick={() => router.push(`/admin/jenis/edit?id=${d.id}`)}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteData(d.id)}
                      type="button"
                      className="btn btn-danger"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
